namespace ForestManagement.Api.DTOs;

public class ForestAreaDto
{
    public int Id { get; set; }
    public string Code { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public decimal Area { get; set; }
    public string? TreeType { get; set; }
    public string? Location { get; set; }
    public int? PlantYear { get; set; }
    public string Status { get; set; } = string.Empty;
    public int LandOwnerId { get; set; }
    public string? LandOwnerName { get; set; }
    public DateTime CreatedAt { get; set; }
}

public class CreateForestAreaDto
{
    public string Code { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public decimal Area { get; set; }
    public string? TreeType { get; set; }
    public string? Location { get; set; }
    public int? PlantYear { get; set; }
    public string Status { get; set; } = "Active";
    public int LandOwnerId { get; set; }
}

public class UpdateForestAreaDto
{
    public string? Code { get; set; }
    public string? Name { get; set; }
    public decimal? Area { get; set; }
    public string? TreeType { get; set; }
    public string? Location { get; set; }
    public int? PlantYear { get; set; }
    public string? Status { get; set; }
    public int? LandOwnerId { get; set; }
}

