import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding Database...");
  
  // Clear existing data
  await prisma.shift.deleteMany();
  await prisma.staff.deleteMany();
  await prisma.review.deleteMany();
  await prisma.dailyRevenue.deleteMany();
  await prisma.reservation.deleteMany();
  await prisma.serviceEvent.deleteMany();
  await prisma.table.deleteMany();
  await prisma.managerInvite.deleteMany();
  await prisma.user.deleteMany();
  await prisma.menuItem.deleteMany();

  // Create default users
  console.log("Creating default users...");
  
  const ownerPassword = await bcrypt.hash("owner123", 10);
  const managerPassword = await bcrypt.hash("manager123", 10);

  await prisma.user.create({
    data: {
      name: "Velora Owner",
      email: "owner@velora.com",
      password: ownerPassword,
      role: "OWNER"
    }
  });

  await prisma.user.create({
    data: {
      name: "Velora Manager",
      email: "manager@velora.com",
      password: managerPassword,
      role: "MANAGER"
    }
  });

  console.log("✓ Default users created");
  console.log("  Owner: owner@velora.com / owner123");
  console.log("  Manager: manager@velora.com / manager123");

  const tablesData = [
    // Main Floor
    { id: "T1", tableNumber: 1, capacity: 2, status: "AVAILABLE", zone: "Main", posX: 150, posY: 100 },
    { id: "T2", tableNumber: 2, capacity: 4, status: "SEATED", zone: "Main", posX: 300, posY: 100 },
    { id: "T3", tableNumber: 3, capacity: 2, status: "RESERVED", zone: "Main", posX: 450, posY: 100 },
    { id: "T4", tableNumber: 4, capacity: 4, status: "AVAILABLE", zone: "Main", posX: 150, posY: 200 },
    { id: "T5", tableNumber: 5, capacity: 6, status: "DINING", zone: "Main", posX: 300, posY: 200 },
    { id: "T6", tableNumber: 6, capacity: 2, status: "CLEANING", zone: "Main", posX: 450, posY: 200 },
    { id: "T7", tableNumber: 7, capacity: 4, status: "AVAILABLE", zone: "Main", posX: 150, posY: 300 },
    { id: "T8", tableNumber: 8, capacity: 8, status: "DELAYED_SERVICE", zone: "Main", posX: 300, posY: 300 },
    { id: "T9", tableNumber: 9, capacity: 4, status: "AVAILABLE", zone: "Main", posX: 450, posY: 300 },

    // Window Zone
    { id: "W1", tableNumber: 10, capacity: 2, status: "RESERVED", zone: "Window", posX: 650, posY: 100 },
    { id: "W2", tableNumber: 11, capacity: 2, status: "SEATED", zone: "Window", posX: 650, posY: 200 },
    { id: "W3", tableNumber: 12, capacity: 4, status: "AVAILABLE", zone: "Window", posX: 650, posY: 300 },
    { id: "W4", tableNumber: 13, capacity: 4, status: "AVAILABLE", zone: "Window", posX: 650, posY: 400 },
    { id: "W5", tableNumber: 14, capacity: 2, status: "CLEANING", zone: "Window", posX: 650, posY: 500 },

    // VIP Lounge
    { id: "V1", tableNumber: 20, capacity: 6, status: "RESERVED", zone: "VIP", posX: 200, posY: 500 },
    { id: "V2", tableNumber: 21, capacity: 4, status: "DINING", zone: "VIP", posX: 350, posY: 500 },
    { id: "V3", tableNumber: 22, capacity: 8, status: "AVAILABLE", zone: "VIP", posX: 500, posY: 500 },

    // Terrace
    { id: "TR1", tableNumber: 30, capacity: 4, status: "AVAILABLE", zone: "Terrace", posX: 150, posY: 650 },
    { id: "TR2", tableNumber: 31, capacity: 2, status: "SEATED", zone: "Terrace", posX: 300, posY: 650 },
    { id: "TR3", tableNumber: 32, capacity: 6, status: "RESERVED", zone: "Terrace", posX: 450, posY: 650 },
    { id: "TR4", tableNumber: 33, capacity: 4, status: "CLEANING", zone: "Terrace", posX: 600, posY: 650 },

    // Private Dining
    { id: "P1", tableNumber: 40, capacity: 12, status: "RESERVED", zone: "Private", posX: 800, posY: 150 },
    { id: "P2", tableNumber: 41, capacity: 10, status: "AVAILABLE", zone: "Private", posX: 800, posY: 350 },
  ];

  await prisma.table.createMany({
    data: tablesData.map(t => ({
        ...t,
        status: t.status as any,
    }))
  });

  const today = new Date();
  
  await prisma.reservation.createMany({
    data: [
      {
        guest_name: "Bruce Wayne",
        guest_count: 2,
        reservation_time: new Date(today.setHours(19, 0, 0, 0)),
        table_id: "W1",
        status: "CONFIRMED",
        special_request: "Anniversary dinner, window seat if possible",
        vip: true
      },
      {
        guest_name: "Tony Stark",
        guest_count: 4,
        reservation_time: new Date(today.setHours(20, 30, 0, 0)),
        table_id: "V1",
        status: "PENDING",
        special_request: "Tasting menu requested",
        vip: true
      },
      {
        guest_name: "Diana Prince",
        guest_count: 1,
        reservation_time: new Date(today.setHours(18, 0, 0, 0)),
        table_id: "T2",
        status: "SEATED",
        vip: false
      }
    ]
  });

  // Reviews
  await prisma.review.createMany({
    data: [
      {
        guest_name: "Eleanor Vance",
        rating: 5,
        comment: "Impeccable service and an unforgettable culinary experience. The sommelier recommendations were spot on.",
        platform: "OpenTable",
        category: "Food Quality",
        responded: true,
        created_at: new Date(Date.now() - 2 * 86400000),
      },
      {
        guest_name: "Marcus Thorne",
        rating: 4,
        comment: "Beautiful ambiance. The main courses were divine, though dessert wait was longer than expected on a busy night.",
        platform: "Google",
        category: "Service Speed",
        responded: false,
        created_at: new Date(Date.now() - 5 * 86400000),
      },
      {
        guest_name: "Sophia Laurent",
        rating: 5,
        comment: "A masterclass in modern dining. Every detail from the lighting to the plating is meticulously curated.",
        platform: "Yelp",
        category: "Ambiance",
        responded: true,
        created_at: new Date(Date.now() - 8 * 86400000),
      },
      {
        guest_name: "James Okonkwo",
        rating: 3,
        comment: "Food excellent but we waited twenty minutes between courses during peak hour.",
        platform: "Google",
        category: "Service Speed",
        responded: false,
        created_at: new Date(Date.now() - 12 * 86400000),
      },
    ],
  });

  // Daily revenue (last 14 days)
  const revenueData = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    d.setHours(0, 0, 0, 0);
    const covers = 40 + Math.floor(Math.random() * 35);
    revenueData.push({
      date: d,
      revenue: covers * 185,
      covers,
    });
  }
  await prisma.dailyRevenue.createMany({ data: revenueData });

  // Staff & shifts
  const elena = await prisma.staff.create({
    data: { name: "Elena R.", role: "SOMMELIER", section: "All", hourlyRate: 32 },
  });
  const marcus = await prisma.staff.create({
    data: { name: "Marcus T.", role: "SERVER", section: "Main", hourlyRate: 22 },
  });
  const sarah = await prisma.staff.create({
    data: { name: "Sarah J.", role: "SERVER", section: "VIP / Window", hourlyRate: 24 },
  });
  const david = await prisma.staff.create({
    data: { name: "David K.", role: "RUNNER", section: "Terrace", hourlyRate: 20 },
  });

  const shiftStart = new Date();
  shiftStart.setHours(17, 0, 0, 0);
  const shiftEnd = new Date();
  shiftEnd.setHours(23, 0, 0, 0);

  await prisma.shift.createMany({
    data: [
      { staff_id: elena.id, start_time: shiftStart, end_time: shiftEnd, status: "ON_SHIFT", section: "All" },
      { staff_id: marcus.id, start_time: shiftStart, end_time: shiftEnd, status: "ON_SHIFT", section: "Main" },
      { staff_id: sarah.id, start_time: shiftStart, end_time: shiftEnd, status: "LATE", section: "VIP" },
      { staff_id: david.id, start_time: shiftStart, end_time: shiftEnd, status: "SCHEDULED", section: "Terrace" },
    ],
  });

  // Historical reservations for repeat guest analytics
  const past = new Date();
  past.setDate(past.getDate() - 14);
  await prisma.reservation.create({
    data: {
      guest_name: "Bruce Wayne",
      guest_count: 2,
      reservation_time: past,
      table_id: "V2",
      status: "COMPLETED",
      vip: true,
    },
  });

  // Menu items
  await prisma.menuItem.createMany({
    data: [
      // Tasting Menu
      { name: "Amuse-Bouche Trio", category: "Tasting", price: 0, description: "Seasonal trio to awaken the palate", isAvailable: true },
      { name: "Scallop Carpaccio", category: "Tasting", price: 28, description: "With citrus vinaigrette and microgreens", isAvailable: true },
      { name: "Foie Gras Terrine", category: "Tasting", price: 32, description: "Served with brioche toast and fig compote", isAvailable: true },
      { name: "Wagyu Beef Tartare", category: "Tasting", price: 38, description: "With quail egg and truffle aioli", isAvailable: true },
      { name: "Pan-Seared Duck Breast", category: "Tasting", price: 42, description: "With cherry reduction and parsnip purée", isAvailable: true },
      { name: "Lobster Thermidor", category: "Tasting", price: 48, description: "Classic preparation with cognac cream", isAvailable: true },
      { name: "Cheese Selection", category: "Tasting", price: 18, description: "Artisanal cheeses with honeycomb and walnuts", isAvailable: true },
      { name: "Chocolate Soufflé", category: "Tasting", price: 16, description: "With vanilla crème anglaise", isAvailable: true },

      // À la Carte - Starters
      { name: "Burrata & Heirloom Tomatoes", category: "Starters", price: 18, description: "With basil oil and aged balsamic", isAvailable: true },
      { name: "Tuna Tartare", category: "Starters", price: 22, description: "With avocado, sesame, and wonton crisps", isAvailable: true },
      { name: "French Onion Soup", category: "Starters", price: 14, description: "With gruyère crouton", isAvailable: true },
      { name: "Escargots de Bourgogne", category: "Starters", price: 16, description: "With garlic herb butter", isAvailable: true },

      // À la Carte - Mains
      { name: "Filet Mignon", category: "Mains", price: 52, description: "8oz with truffle pomme purée and asparagus", isAvailable: true },
      { name: "Pan-Roasted Salmon", category: "Mains", price: 38, description: "With lemon beurre blanc and seasonal vegetables", isAvailable: true },
      { name: "Lamb Rack", category: "Mains", price: 46, description: "With rosemary jus and roasted potatoes", isAvailable: true },
      { name: "Duck Confit", category: "Mains", price: 42, description: "With braised red cabbage and orange glaze", isAvailable: true },
      { name: "Veal Piccata", category: "Mains", price: 40, description: "With capers, lemon, and angel hair pasta", isAvailable: true },

      // Desserts
      { name: "Crème Brûlée", category: "Desserts", price: 14, description: "Classic vanilla bean custard with caramelized sugar", isAvailable: true },
      { name: "Tiramisu", category: "Desserts", price: 14, description: "Espresso-soaked ladyfingers with mascarpone", isAvailable: true },
      { name: "Panna Cotta", category: "Desserts", price: 12, description: "Vanilla with berry compote", isAvailable: true },
      { name: "Profiteroles", category: "Desserts", price: 14, description: "Chocolate-filled with warm chocolate sauce", isAvailable: true },

      // Wines
      { name: "Château Margaux 2018", category: "Wines", price: 320, description: "Bordeaux, France - Full-bodied red", isAvailable: true },
      { name: "Dom Pérignon 2012", category: "Wines", price: 280, description: "Champagne, France - Elegant and complex", isAvailable: true },
      { name: "Opus One 2019", category: "Wines", price: 240, description: "Napa Valley, USA - Bold cabernet blend", isAvailable: true },
      { name: "Cloudy Bay Sauvignon Blanc", category: "Wines", price: 65, description: "Marlborough, New Zealand - Crisp white", isAvailable: true },
      { name: "Pinot Noir - Russian River", category: "Wines", price: 85, description: "Sonoma, USA - Elegant red fruit notes", isAvailable: true },
    ]
  });

  console.log("\n✅ Seeding Complete!");
  console.log("\n📧 Login Credentials:");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("OWNER:");
  console.log("  Email: owner@velora.com");
  console.log("  Password: owner123");
  console.log("\nMANAGER:");
  console.log("  Email: manager@velora.com");
  console.log("  Password: manager123");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
