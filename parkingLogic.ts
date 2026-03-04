import { SHOP_ZONES } from '../data/shopData';
import { THEATRE_ZONES, SHOW_TIMES } from '../data/theatreData';
import { occupiedSlots } from './mqttService';

// ==========================================
// 🕹️ TESTING CONTROL PANEL
// ==========================================
const USE_TEST_MODE = true;  // Set to FALSE to use real time
const TEST_HOUR = 13;        // Fake Hour (0 - 23)
const TEST_MINUTE = 15;      // Fake Minute
const TEST_DAY = 1;          // 0=Sunday, 1=Monday, ... 6=Saturday
// ==========================================

// CONFIGURATION (THE FIX IS APPLIED HERE)
// We use "as" to tell TypeScript this variable CAN be either one, preventing the error.
export const CURRENT_MODE = 'MALL' as 'MALL' | 'THEATRE'; 

// Change to 'bikes' if you want to test bike slots
const VEHICLE_TYPE = 'cars' as 'cars' | 'bikes'; 

// --- HELPER FUNCTIONS ---
const getMinutes = (timeStr: string) => {
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + m;
};

const getRandomSlot = (slots: string[]) => {
  // FILTER OUT SLOTS THAT THE ESP32 SAYS ARE OCCUPIED
  const availableSlots = slots.filter(slot => !occupiedSlots.includes(slot));

  if (!availableSlots || availableSlots.length === 0) return "FULL (No slots available)";
  
  const randomIndex = Math.floor(Math.random() * availableSlots.length);
  return availableSlots[randomIndex];
};
export const getAssignedSlot = (): string => {
  // REAL TIME
  const now = new Date();
  
  // LOGIC: Use Test Data if enabled, otherwise use Real Time
  const currentHour = USE_TEST_MODE ? TEST_HOUR : now.getHours();
  const currentMinutes = USE_TEST_MODE ? TEST_MINUTE : now.getMinutes();
  const totalNowMinutes = currentHour * 60 + currentMinutes;
  const day = USE_TEST_MODE ? TEST_DAY : now.getDay();
  const isWeekend = day === 0 || day === 6;

  console.log(`Checking Logic for Mode: ${CURRENT_MODE} | Time: ${currentHour}:${currentMinutes} | Day: ${day}`);

  // =========================================================
  // SCENARIO 1: SHOPPING COMPLEX
  // =========================================================
  if (CURRENT_MODE === 'MALL') {
    
    // WEEKEND LOGIC
    if (isWeekend) {
      // 9 AM - 12 PM: Medium Crowd -> Near Exits
      if (currentHour >= 9 && currentHour < 12) {
        return getRandomSlot(SHOP_ZONES.NEAR_EXITS[VEHICLE_TYPE]);
      }
      // 12 PM - 10 PM: High Crowd -> FCFS (General)
      if (currentHour >= 12 && currentHour < 22) {
         return getRandomSlot(SHOP_ZONES.GENERAL[VEHICLE_TYPE]);
      }
    }

    // WEEKDAY LOGIC (Mon-Fri)
    else {
      // 9 AM - 12 PM: Less Crowd -> Near Shops
      if (currentHour >= 9 && currentHour < 12) {
        return getRandomSlot(SHOP_ZONES.NEAR_SHOPS[VEHICLE_TYPE]);
      }

      // 12 PM - 4 PM: Medium Crowd -> Near Exits
      if (currentHour >= 12 && currentHour < 16) {
        return getRandomSlot(SHOP_ZONES.NEAR_EXITS[VEHICLE_TYPE]);
      }

      // 4 PM - 6 PM: Mixed (Shops + Exits)
      if (currentHour >= 16 && currentHour < 18) {
        const mixedPool = [...SHOP_ZONES.NEAR_EXITS[VEHICLE_TYPE], ...SHOP_ZONES.NEAR_SHOPS[VEHICLE_TYPE]];
        return getRandomSlot(mixedPool);
      }

      // 6 PM - 10 PM: High Crowd -> General
      if (currentHour >= 18 && currentHour < 22) {
        return getRandomSlot(SHOP_ZONES.GENERAL[VEHICLE_TYPE]);
      }
    }

    // Fallback (Late night or early morning)
    return getRandomSlot(SHOP_ZONES.GENERAL[VEHICLE_TYPE]);
  }

  // =========================================================
  // SCENARIO 2: MOVIE THEATRE
  // =========================================================
  if (CURRENT_MODE === 'THEATRE') {
    // Check Show Times (30 mins before, 15 mins after)
    const isShowTimeNearby = SHOW_TIMES.some(time => {
      const showMins = getMinutes(time);
      return totalNowMinutes >= (showMins - 30) && totalNowMinutes <= (showMins + 15);
    });

    if (isShowTimeNearby) {
      return getRandomSlot(THEATRE_ZONES.NEAR_SCREEN[VEHICLE_TYPE]);
    }

    return getRandomSlot(THEATRE_ZONES.GENERAL[VEHICLE_TYPE]);
  }

  return "Overflow-00";
};