namespace ForestManagement.Api.Models;

public class ForestArea
{
    public int Id { get; set; }
    public string Code { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public decimal Area { get; set; }
    public string? TreeType { get; set; }
    public string? Location { get; set; }
    public int? PlantYear { get; set; }
    public string Status { get; set; } = "Active"; // Active / Harvested / Paused
    public int LandOwnerId { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    
    // Navigation property
    public LandOwner LandOwner { get; set; } = null!;
}

