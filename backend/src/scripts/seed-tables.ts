import prisma from '../prisma/client';

const tables = [
  // Main Dining Area
  { tableNumber: 1, capacity: 2, zone: 'Main Dining', posX: 100, posY: 100, status: 'AVAILABLE' as const },
  { tableNumber: 2, capacity: 2, zone: 'Main Dining', posX: 200, posY: 100, status: 'AVAILABLE' as const },
  { tableNumber: 3, capacity: 4, zone: 'Main Dining', posX: 300, posY: 100, status: 'AVAILABLE' as const },
  { tableNumber: 4, capacity: 4, zone: 'Main Dining', posX: 400, posY: 100, status: 'AVAILABLE' as const },
  { tableNumber: 5, capacity: 6, zone: 'Main Dining', posX: 100, posY: 200, status: 'AVAILABLE' as const },
  { tableNumber: 6, capacity: 6, zone: 'Main Dining', posX: 200, posY: 200, status: 'AVAILABLE' as const },
  
  // Private Dining
  { tableNumber: 7, capacity: 8, zone: 'Private Dining', posX: 300, posY: 200, status: 'AVAILABLE' as const },
  { tableNumber: 8, capacity: 10, zone: 'Private Dining', posX: 400, posY: 200, status: 'AVAILABLE' as const },
  
  // Terrace
  { tableNumber: 9, capacity: 2, zone: 'Terrace', posX: 100, posY: 300, status: 'AVAILABLE' as const },
  { tableNumber: 10, capacity: 4, zone: 'Terrace', posX: 200, posY: 300, status: 'AVAILABLE' as const },
  { tableNumber: 11, capacity: 4, zone: 'Terrace', posX: 300, posY: 300, status: 'AVAILABLE' as const },
  { tableNumber: 12, capacity: 2, zone: 'Terrace', posX: 400, posY: 300, status: 'AVAILABLE' as const },
  
  // Bar Area
  { tableNumber: 13, capacity: 2, zone: 'Bar', posX: 100, posY: 400, status: 'AVAILABLE' as const },
  { tableNumber: 14, capacity: 2, zone: 'Bar', posX: 200, posY: 400, status: 'AVAILABLE' as const },
  { tableNumber: 15, capacity: 4, zone: 'Bar', posX: 300, posY: 400, status: 'AVAILABLE' as const },
  
  // Window Section
  { tableNumber: 16, capacity: 2, zone: 'Window', posX: 400, posY: 400, status: 'AVAILABLE' as const },
  { tableNumber: 17, capacity: 2, zone: 'Window', posX: 500, posY: 100, status: 'AVAILABLE' as const },
  { tableNumber: 18, capacity: 4, zone: 'Window', posX: 500, posY: 200, status: 'AVAILABLE' as const },
  { tableNumber: 19, capacity: 4, zone: 'Window', posX: 500, posY: 300, status: 'AVAILABLE' as const },
  { tableNumber: 20, capacity: 6, zone: 'Window', posX: 500, posY: 400, status: 'AVAILABLE' as const },
];

async function seedTables() {
  console.log('🪑 Seeding tables...');
  
  try {
    // Clear existing tables (be careful with this in production!)
    await prisma.table.deleteMany({});
    console.log('   Cleared existing tables');
    
    // Insert new tables
    for (const table of tables) {
      await prisma.table.create({
        data: table,
      });
      console.log(`   ✓ Added: Table ${table.tableNumber} (${table.zone}) - Capacity: ${table.capacity}`);
    }
    
    const count = await prisma.table.count();
    
    // Summary by zone
    const zones = await prisma.table.groupBy({
      by: ['zone'],
      _count: true,
    });
    
    console.log(`\n📊 Tables by Zone:`);
    zones.forEach(zone => {
      console.log(`   ${zone.zone}: ${zone._count} tables`);
    });
    
    console.log(`\n✅ Tables seeded successfully! Total tables: ${count}`);
  } catch (error) {
    console.error('❌ Error seeding tables:', error);
    throw error;
  }
}

seedTables()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
