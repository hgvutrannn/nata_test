namespace ForestManagement.Api.DTOs;

public class UserDto
{
    public int Id { get; set; }
    public string UserName { get; set; } = string.Empty;
    public string? FullName { get; set; }
    public string Role { get; set; } = string.Empty;
    public string? Email { get; set; }
    public DateTime CreatedAt { get; set; }
}

public class CreateUserDto
{
    public string UserName { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
    public string? FullName { get; set; }
    public string Role { get; set; } = "User";
    public string? Email { get; set; }
}

public class UpdateUserDto
{
    public string? FullName { get; set; }
    public string? Role { get; set; }
    public string? Email { get; set; }
    public string? Password { get; set; }
}

