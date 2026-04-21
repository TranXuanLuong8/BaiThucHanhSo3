using API.Data;
using API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ParkingItemsController : ControllerBase
{
    private readonly ApiDbContext _context;

    public ParkingItemsController(ApiDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<ParkingItem>>> GetAll()
    {
        var items = await _context.ParkingItems.OrderByDescending(x => x.EntryTime).ToListAsync();
        return Ok(items);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<ParkingItem>> GetById(int id)
    {
        var item = await _context.ParkingItems.FindAsync(id);
        if (item is null)
        {
            return NotFound();
        }

        return Ok(item);
    }

    [HttpPost]
    public async Task<ActionResult<ParkingItem>> Create(ParkingItem request)
    {
        _context.ParkingItems.Add(request);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetById), new { id = request.Id }, request);
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult<ParkingItem>> Update(int id, ParkingItem request)
    {
        var item = await _context.ParkingItems.FindAsync(id);
        if (item is null)
        {
            return NotFound();
        }

        item.PlateNumber = request.PlateNumber;
        item.EntryTime = request.EntryTime;
        item.IsPaid = request.IsPaid;

        await _context.SaveChangesAsync();
        return Ok(item);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var item = await _context.ParkingItems.FindAsync(id);
        if (item is null)
        {
            return NotFound();
        }

        _context.ParkingItems.Remove(item);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}
