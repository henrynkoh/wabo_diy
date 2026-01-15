import { getDistance } from 'geolib';

// Zip code 98092 coordinates (Renton, WA approximate)
export const TARGET_ZIP = '98092';
export const TARGET_LAT = 47.4829;
export const TARGET_LON = -122.2171;
export const MAX_DISTANCE_MILES = 100;

export interface HomeListing {
  id: string;
  price: number;
  pricePerSqft: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  lotSize: number;
  garageSize: number;
  mls: string;
  address: string;
  link: string;
  latitude: number;
  longitude: number;
  stories: number;
  listingDate?: string;
}

export function calculateDistance(lat: number, lon: number): number {
  const distanceMeters = getDistance(
    { latitude: TARGET_LAT, longitude: TARGET_LON },
    { latitude: lat, longitude: lon }
  );
  return distanceMeters * 0.000621371; // Convert meters to miles
}

export function filterListings(listings: HomeListing[]): HomeListing[] {
  return listings.filter(listing => {
    // 3+ bedrooms
    if (listing.bedrooms < 3) return false;
    
    // 2+ bathrooms
    if (listing.bathrooms < 2) return false;
    
    // 2000+ sqft
    if (listing.sqft < 2000) return false;
    
    // Rambler (1 story)
    if (listing.stories !== 1) return false;
    
    // Within 100 miles
    const distance = calculateDistance(listing.latitude, listing.longitude);
    if (distance > MAX_DISTANCE_MILES) return false;
    
    return true;
  });
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-US').format(num);
}

