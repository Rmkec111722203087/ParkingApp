// Total Capacity: 100 Cars, 50 Bikes
export const SHOP_ZONES = {
  // Zone A: Near Shops (Premium) - 30 Cars, 15 Bikes
  NEAR_SHOPS: {
    cars: Array.from({ length: 30 }, (_, i) => `A-Car-${i + 1}`),
    bikes: Array.from({ length: 15 }, (_, i) => `A-Bike-${i + 1}`)
  },
  
  // Zone B: Near Exits (Quick Leave) - 30 Cars, 15 Bikes
  NEAR_EXITS: {
    cars: Array.from({ length: 30 }, (_, i) => `B-Car-${i + 1}`),
    bikes: Array.from({ length: 15 }, (_, i) => `B-Bike-${i + 1}`)
  },

  // Zone C: General Parking (Overflow/FCFS) - 40 Cars, 20 Bikes
  GENERAL: {
    cars: Array.from({ length: 40 }, (_, i) => `C-Car-${i + 1}`),
    bikes: Array.from({ length: 20 }, (_, i) => `C-Bike-${i + 1}`)
  }
};
// Check: 30+30+40 = 100 Cars. 15+15+20 = 50 Bikes.