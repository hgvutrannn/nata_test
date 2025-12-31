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
public class LandOwnersController : ControllerBase
{
    private readonly ForestDbContext _context;

    public LandOwnersController(ForestDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<LandOwnerDto>>> GetLandOwners()
    {
        var landOwners = await _context.LandOwners
            .Select(lo => new LandOwnerDto
            {
                Id = lo.Id,
                Name = lo.Name,
                Phone = lo.Phone,
                Email = lo.Email,
                Address = lo.Address,
                Note = lo.Note
            })
            .ToListAsync();

        return Ok(landOwners);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<LandOwnerDto>> GetLandOwner(int id)
    {
        var landOwner = await _context.LandOwners.FindAsync(id);

        if (landOwner == null)
        {
            return NotFound();
        }

        return Ok(new LandOwnerDto
        {
            Id = landOwner.Id,
            Name = landOwner.Name,
            Phone = landOwner.Phone,
            Email = landOwner.Email,
            Address = landOwner.Address,
            Note = landOwner.Note
        });
    }

    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<LandOwnerDto>> CreateLandOwner([FromBody] CreateLandOwnerDto dto)
    {
        var landOwner = new LandOwner
        {
            Name = dto.Name,
            Phone = dto.Phone,
            Email = dto.Email,
            Address = dto.Address,
            Note = dto.Note
        };

        _context.LandOwners.Add(landOwner);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetLandOwner), new { id = landOwner.Id }, new LandOwnerDto
        {
            Id = landOwner.Id,
            Name = landOwner.Name,
            Phone = landOwner.Phone,
            Email = landOwner.Email,
            Address = landOwner.Address,
            Note = landOwner.Note
        });
    }

    [HttpPut("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> UpdateLandOwner(int id, [FromBody] UpdateLandOwnerDto dto)
    {
        var landOwner = await _context.LandOwners.FindAsync(id);

        if (landOwner == null)
        {
            return NotFound();
        }

        if (!string.IsNullOrEmpty(dto.Name))
            landOwner.Name = dto.Name;
        
        if (dto.Phone != null)
            landOwner.Phone = dto.Phone;
        
        if (dto.Email != null)
            landOwner.Email = dto.Email;
        
        if (dto.Address != null)
            landOwner.Address = dto.Address;
        
        if (dto.Note != null)
            landOwner.Note = dto.Note;

        await _context.SaveChangesAsync();

        return NoContent();
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> DeleteLandOwner(int id)
    {
        var landOwner = await _context.LandOwners
            .Include(lo => lo.ForestAreas)
            .FirstOrDefaultAsync(lo => lo.Id == id);

        if (landOwner == null)
        {
            return NotFound();
        }

        // Check if land owner has forest areas
        if (landOwner.ForestAreas.Any())
        {
            return BadRequest(new { message = "Cannot delete land owner with associated forest areas" });
        }

        _context.LandOwners.Remove(landOwner);
        await _context.SaveChangesAsync();

        return NoContent();
    }
}

