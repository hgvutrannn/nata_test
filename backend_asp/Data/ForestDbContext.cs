using Microsoft.EntityFrameworkCore;
using ForestManagement.Api.Models;

namespace ForestManagement.Api.Data;

public class ForestDbContext : DbContext
{
    public ForestDbContext(DbContextOptions<ForestDbContext> options) : base(options)
    {
    }

    public DbSet<User> Users { get; set; }
    public DbSet<LandOwner> LandOwners { get; set; }
    public DbSet<ForestArea> ForestAreas { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // User configuration
        modelBuilder.Entity<User>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.HasIndex(e => e.UserName).IsUnique();
            entity.Property(e => e.UserName).HasMaxLength(100).IsRequired();
            entity.Property(e => e.Password).IsRequired();
            entity.Property(e => e.FullName).HasMaxLength(150);
            entity.Property(e => e.Role).HasMaxLength(20);
            entity.Property(e => e.Email).HasMaxLength(150);
        });

        // LandOwner configuration
        modelBuilder.Entity<LandOwner>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Name).HasMaxLength(200).IsRequired();
            entity.Property(e => e.Phone).HasMaxLength(20);
            entity.Property(e => e.Email).HasMaxLength(150);
            entity.Property(e => e.Address).HasMaxLength(300);
        });

        // ForestArea configuration
        modelBuilder.Entity<ForestArea>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.HasIndex(e => e.Code).IsUnique();
            entity.Property(e => e.Code).HasMaxLength(50).IsRequired();
            entity.Property(e => e.Name).HasMaxLength(200).IsRequired();
            entity.Property(e => e.Area).HasColumnType("decimal(10,2)");
            entity.Property(e => e.TreeType).HasMaxLength(100);
            entity.Property(e => e.Location).HasMaxLength(300);
            entity.Property(e => e.Status).HasMaxLength(30);
            entity.Property(e => e.LandOwnerId).IsRequired();
            
            entity.HasOne(e => e.LandOwner)
                  .WithMany(lo => lo.ForestAreas)
                  .HasForeignKey(e => e.LandOwnerId)
                  .OnDelete(DeleteBehavior.Restrict);
        });
    }
}

