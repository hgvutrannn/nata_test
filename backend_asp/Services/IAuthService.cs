using ForestManagement.Api.DTOs;

namespace ForestManagement.Api.Services;

public interface IAuthService
{
    Task<LoginResponse?> LoginAsync(LoginRequest request);
    string GenerateJwtToken(string userName, string role);
}

