namespace ForestManagement.Api.Models;

public class LandOwner
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Phone { get; set; }
    public string? Email { get; set; }
    public string? Address { get; set; }
    public string? Note { get; set; }
    
    // Navigation property
    public ICollection<ForestArea> ForestAreas { get; set; } = new List<ForestArea>();
}

