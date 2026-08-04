import prisma from '../prisma/client';

const menuItems = [
  // Starters
  { 
    name: "Scallop Ceviche", 
    category: "Starters", 
    price: 3500, 
    description: "Tiger's milk · Compressed cucumber · Dill oil",
    isAvailable: true
  },
  { 
    name: "Roasted Bone Marrow", 
    category: "Starters", 
    price: 2800, 
    description: "Sourdough · Parsley salad · Pickled shallots",
    isAvailable: true
  },
  { 
    name: "Burrata & Heritage Tomato", 
    category: "Starters", 
    price: 2400, 
    description: "Aged balsamic · Basil oil · Focaccia crumb",
    isAvailable: true
  },
  
  // Mains
  { 
    name: "Dry-Aged Duck Breast", 
    category: "Mains", 
    price: 6800, 
    description: "Bigarade sauce · Celeriac purée · Hazelnuts",
    isAvailable: true
  },
  { 
    name: "Turbot Meunière", 
    category: "Mains", 
    price: 7800, 
    description: "Brown butter · Capers · Lemon · Micro herbs",
    isAvailable: true
  },
  { 
    name: "Lamb Rack Provençal", 
    category: "Mains", 
    price: 7300, 
    description: "Tapenade crust · Ratatouille · Jus gras",
    isAvailable: true
  },
  { 
    name: "Mushroom Wellington", 
    category: "Mains", 
    price: 5500, 
    description: "Duxelles · Truffle béchamel · Red wine jus",
    isAvailable: true
  },
  
  // Sides
  { 
    name: "Truffle Pommes Purée", 
    category: "Sides", 
    price: 1500, 
    description: "Périgord truffle · Cultured butter",
    isAvailable: true
  },
  { 
    name: "Haricots Verts", 
    category: "Sides", 
    price: 1100, 
    description: "Toasted almonds · Lemon zest · Sea salt",
    isAvailable: true
  },
  { 
    name: "Seasonal Mushrooms", 
    category: "Sides", 
    price: 1350, 
    description: "Garlic · Thyme · Sherry reduction",
    isAvailable: true
  },
  
  // Desserts
  { 
    name: "Soufflé au Grand Marnier", 
    category: "Desserts", 
    price: 2200, 
    description: "Crème anglaise · Candied orange zest",
    isAvailable: true
  },
  { 
    name: "Millefeuille Vanille", 
    category: "Desserts", 
    price: 1950, 
    description: "Madagascar vanilla cream · Caramelised puff · Gold leaf",
    isAvailable: true
  },
  { 
    name: "Dark Chocolate Délice", 
    category: "Desserts", 
    price: 1850, 
    description: "Salted caramel · Champagne espuma · Cocoa tuile",
    isAvailable: true
  },
  { 
    name: "Île Flottante", 
    category: "Desserts", 
    price: 1700, 
    description: "Praline · Caramel · Almond anglaise",
    isAvailable: true
  },
  { 
    name: "Tarte Tatin", 
    category: "Desserts", 
    price: 1850, 
    description: "Calvados · Crème fraîche · Fleur de sel",
    isAvailable: true
  },
  { 
    name: "Cheese Trolley", 
    category: "Desserts", 
    price: 2700, 
    description: "Selection of 5 · Accompaniments",
    isAvailable: true
  },
  
  // Tasting Menu (Special)
  { 
    name: "6-Course Tasting Menu", 
    category: "Tasting", 
    price: 24500, 
    description: "Chef's seasonal selection with optional wine pairing (+₹10,500)",
    isAvailable: true
  },

  // Additional featured items
  { 
    name: "Wagyu A5 Striploin", 
    category: "Mains", 
    price: 12500, 
    description: "Truffle demi-glace · Pommes fondant · Watercress",
    isAvailable: true
  },
  { 
    name: "Cured Sea Bass", 
    category: "Starters", 
    price: 7800, 
    description: "Yuzu beurre blanc · Caviar · Micro shiso",
    isAvailable: true
  },
  { 
    name: "Pan-Roasted Salmon", 
    category: "Mains", 
    price: 4700, 
    description: "With lemon beurre blanc and seasonal vegetables",
    isAvailable: true
  },
  { 
    name: "Filet Mignon", 
    category: "Mains", 
    price: 6400, 
    description: "8oz with truffle pomme purée and asparagus",
    isAvailable: true
  },
  { 
    name: "Lamb Rack", 
    category: "Mains", 
    price: 5700, 
    description: "With rosemary jus and roasted potatoes",
    isAvailable: true
  },
  { 
    name: "Duck Confit", 
    category: "Mains", 
    price: 5200, 
    description: "With braised red cabbage and orange glaze",
    isAvailable: true
  },
  { 
    name: "Veal Piccata", 
    category: "Mains", 
    price: 4900, 
    description: "With capers, lemon, and angel hair pasta",
    isAvailable: true
  },
  { 
    name: "Profiteroles", 
    category: "Desserts", 
    price: 1700, 
    description: "Chocolate-filled with warm chocolate sauce",
    isAvailable: true
  },
  { 
    name: "Tiramisu", 
    category: "Desserts", 
    price: 1600, 
    description: "Espresso-soaked ladyfingers with mascarpone",
    isAvailable: true
  },
  { 
    name: "Crème Brûlée", 
    category: "Desserts", 
    price: 1700, 
    description: "Classic vanilla bean custard with caramelized sugar",
    isAvailable: true
  },
  { 
    name: "Panna Cotta", 
    category: "Desserts", 
    price: 1500, 
    description: "Vanilla with berry compote",
    isAvailable: true
  },
];

async function seedMenu() {
  console.log('🌱 Seeding menu items...');
  
  try {
    // Clear existing menu items
    await prisma.menuItem.deleteMany({});
    console.log('   Cleared existing menu items');
    
    // Insert new menu items
    for (const item of menuItems) {
      await prisma.menuItem.create({
        data: item,
      });
      console.log(`   ✓ Added: ${item.name} (${item.category}) - ₹${item.price}`);
    }
    
    const count = await prisma.menuItem.count();
    console.log(`\n✅ Menu seeded successfully! Total items: ${count}`);
  } catch (error) {
    console.error('❌ Error seeding menu:', error);
    throw error;
  }
}

seedMenu()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
