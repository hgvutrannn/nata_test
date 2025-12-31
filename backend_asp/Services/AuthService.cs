using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using ForestManagement.Api.Data;
using ForestManagement.Api.DTOs;
using ForestManagement.Api.Models;
using BCrypt.Net;

namespace ForestManagement.Api.Services;

public class AuthService : IAuthService
{
    private readonly ForestDbContext _context;
    private readonly IConfiguration _configuration;

    public AuthService(ForestDbContext context, IConfiguration configuration)
    {
        _context = context;
        _configuration = configuration;
    }

    public async Task<LoginResponse?> LoginAsync(LoginRequest request)
    {
        var user = await _context.Users
            .FirstOrDefaultAsync(u => u.UserName == request.UserName);

        if (user == null)
            return null;

        // Verify password - support both BCrypt hashed and plain text (for backward compatibility)
        bool passwordValid = false;
        
        // Try BCrypt first (for new passwords)
        try
        {
            passwordValid = BCrypt.Net.BCrypt.Verify(request.Password, user.Password);
        }
        catch
        {
            // If BCrypt verification fails, try plain text comparison (for existing database)
            passwordValid = user.Password == request.Password;
        }
        
        if (!passwordValid)
            return null;

        var token = GenerateJwtToken(user.UserName, user.Role);

        return new LoginResponse
        {
            Token = token,
            UserName = user.UserName,
            FullName = user.FullName ?? string.Empty,
            Role = user.Role,
            Email = user.Email ?? string.Empty
        };
    }

    public string GenerateJwtToken(string userName, string role)
    {
        var jwtSettings = _configuration.GetSection("JwtSettings");
        var secretKey = jwtSettings["SecretKey"];
        var issuer = jwtSettings["Issuer"];
        var audience = jwtSettings["Audience"];
        var expirationMinutes = int.Parse(jwtSettings["ExpirationMinutes"] ?? "60");

        var claims = new[]
        {
            new Claim(ClaimTypes.Name, userName),
            new Claim(ClaimTypes.Role, role),
            new Claim(JwtRegisteredClaimNames.Sub, userName),
            new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
        };

        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secretKey!));
        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        var token = new JwtSecurityToken(
            issuer: issuer,
            audience: audience,
            claims: claims,
            expires: DateTime.UtcNow.AddMinutes(expirationMinutes),
            signingCredentials: creds
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}

