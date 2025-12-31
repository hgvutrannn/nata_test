using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ForestManagement.Api.Data;
using ForestManagement.Api.DTOs;
using ForestManagement.Api.Models;

namespace ForestManagement.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class ForestAreasController : ControllerBase
{
    private readonly ForestDbContext _context;

    public ForestAreasController(ForestDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<ForestAreaDto>>> GetForestAreas()
    {
        var forestAreas = await _context.ForestAreas
            .Include(fa => fa.LandOwner)
            .Select(fa => new ForestAreaDto
            {
                Id = fa.Id,
                Code = fa.Code,
                Name = fa.Name,
                Area = fa.Area,
                TreeType = fa.TreeType,
                Location = fa.Location,
                PlantYear = fa.PlantYear,
                Status = fa.Status,
                LandOwnerId = fa.LandOwnerId,
                LandOwnerName = fa.LandOwner.Name,
                CreatedAt = fa.CreatedAt
            })
            .ToListAsync();

        return Ok(forestAreas);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<ForestAreaDto>> GetForestArea(int id)
    {
        var forestArea = await _context.ForestAreas
            .Include(fa => fa.LandOwner)
            .FirstOrDefaultAsync(fa => fa.Id == id);

        if (forestArea == null)
        {
            return NotFound();
        }

        return Ok(new ForestAreaDto
        {
            Id = forestArea.Id,
            Code = forestArea.Code,
            Name = forestArea.Name,
            Area = forestArea.Area,
            TreeType = forestArea.TreeType,
            Location = forestArea.Location,
            PlantYear = forestArea.PlantYear,
            Status = forestArea.Status,
            LandOwnerId = forestArea.LandOwnerId,
            LandOwnerName = forestArea.LandOwner.Name,
            CreatedAt = forestArea.CreatedAt
        });
    }

    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<ForestAreaDto>> CreateForestArea([FromBody] CreateForestAreaDto dto)
    {
        // Check if code already exists
        if (await _context.ForestAreas.AnyAsync(fa => fa.Code == dto.Code))
        {
            return BadRequest(new { message = "Forest area code already exists" });
        }

        // Check if land owner exists
        var landOwner = await _context.LandOwners.FindAsync(dto.LandOwnerId);
        if (landOwner == null)
        {
            return BadRequest(new { message = "Land owner not found" });
        }

        var forestArea = new ForestArea
        {
            Code = dto.Code,
            Name = dto.Name,
            Area = dto.Area,
            TreeType = dto.TreeType,
            Location = dto.Location,
            PlantYear = dto.PlantYear,
            Status = dto.Status,
            LandOwnerId = dto.LandOwnerId,
            CreatedAt = DateTime.UtcNow
        };

        _context.ForestAreas.Add(forestArea);
        await _context.SaveChangesAsync();

        await _context.Entry(forestArea)
            .Reference(fa => fa.LandOwner)
            .LoadAsync();

        return CreatedAtAction(nameof(GetForestArea), new { id = forestArea.Id }, new ForestAreaDto
        {
            Id = forestArea.Id,
            Code = forestArea.Code,
            Name = forestArea.Name,
            Area = forestArea.Area,
            TreeType = forestArea.TreeType,
            Location = forestArea.Location,
            PlantYear = forestArea.PlantYear,
            Status = forestArea.Status,
            LandOwnerId = forestArea.LandOwnerId,
            LandOwnerName = forestArea.LandOwner.Name,
            CreatedAt = forestArea.CreatedAt
        });
    }

    [HttpPut("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> UpdateForestArea(int id, [FromBody] UpdateForestAreaDto dto)
    {
        var forestArea = await _context.ForestAreas.FindAsync(id);

        if (forestArea == null)
        {
            return NotFound();
        }

        // Check if code already exists (if changing code)
        if (!string.IsNullOrEmpty(dto.Code) && dto.Code != forestArea.Code)
        {
            if (await _context.ForestAreas.AnyAsync(fa => fa.Code == dto.Code))
            {
                return BadRequest(new { message = "Forest area code already exists" });
            }
            forestArea.Code = dto.Code;
        }

        if (!string.IsNullOrEmpty(dto.Name))
            forestArea.Name = dto.Name;
        
        if (dto.Area.HasValue)
            forestArea.Area = dto.Area.Value;
        
        if (dto.TreeType != null)
            forestArea.TreeType = dto.TreeType;
        
        if (dto.Location != null)
            forestArea.Location = dto.Location;
        
        if (dto.PlantYear.HasValue)
            forestArea.PlantYear = dto.PlantYear;
        
        if (!string.IsNullOrEmpty(dto.Status))
            forestArea.Status = dto.Status;
        
        if (dto.LandOwnerId.HasValue)
        {
            var landOwner = await _context.LandOwners.FindAsync(dto.LandOwnerId.Value);
            if (landOwner == null)
            {
                return BadRequest(new { message = "Land owner not found" });
            }
            forestArea.LandOwnerId = dto.LandOwnerId.Value;
        }

        await _context.SaveChangesAsync();

        return NoContent();
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> DeleteForestArea(int id)
    {
        var forestArea = await _context.ForestAreas.FindAsync(id);

        if (forestArea == null)
        {
            return NotFound();
        }

        _context.ForestAreas.Remove(forestArea);
        await _context.SaveChangesAsync();

        return NoContent();
    }
}

