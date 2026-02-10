export const SHOW_TIMES = [
  "09:00", "12:00", "13:30", "15:30", "17:30", "19:00", "21:00"
];

// Total Capacity: 100 Cars, 50 Bikes
export const THEATRE_ZONES = {
  // Zone S: Near Screens (Priority) - 40 Cars, 20 Bikes
  NEAR_SCREEN: {
    cars: Array.from({ length: 40 }, (_, i) => `S-Car-${i + 1}`),
    bikes: Array.from({ length: 20 }, (_, i) => `S-Bike-${i + 1}`)
  },

  // Zone G: General / Exit - 60 Cars, 30 Bikes
  GENERAL: {
    cars: Array.from({ length: 60 }, (_, i) => `G-Car-${i + 1}`),
    bikes: Array.from({ length: 30 }, (_, i) => `G-Bike-${i + 1}`)
  }
};
// Check: 40+60 = 100 Cars. 20+30 = 50 Bikes.