// src/data/locations/index.ts
import { eridanLocations } from './eridan';
import { shadowhavenLocations } from './shadowhaven';
import { ironforgeLocations } from './ironforge';

export const LOCATIONS = {
  ...eridanLocations,
  ...shadowhavenLocations,
  ...ironforgeLocations,
};

export const getLocationById = (id?: string) => (id ? LOCATIONS[id] : null);