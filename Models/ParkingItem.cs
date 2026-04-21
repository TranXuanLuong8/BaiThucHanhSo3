namespace API.Models
{
    public class ParkingItem
    {
        public int Id { get; set; } 
        public string PlateNumber { get; set; } = string.Empty;
        public DateTime EntryTime { get; set; } = DateTime.Now; 
        public bool IsPaid { get; set; } = false; 
    }
}