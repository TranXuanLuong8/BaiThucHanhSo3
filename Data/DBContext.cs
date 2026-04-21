using Microsoft.EntityFrameworkCore;
using API.Models;

namespace API.Data
{
    public class ApiDbContext : DbContext
    {
        public ApiDbContext(DbContextOptions<ApiDbContext> options) : base(options) { }

        public DbSet<ParkingItem> ParkingItems { get; set; } = null!;
    }
}