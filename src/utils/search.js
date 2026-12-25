import { properties } from '../data/properties';
import { locations } from '../data/locations';

function readBudget(text) {
  const match = text.match(/(?:under|below|up to|upto|max(?:imum)?)\s*(?:₹|rs\.?\s*)?([\d,.]+)\s*(crore|cr|lakh|lac|l)?/i);
  if (!match) return null;
  const amount = Number(match[1].replace(/,/g, ''));
  if (!Number.isFinite(amount)) return null;
  const unit = (match[2] || '').toLowerCase();
  return amount * (unit === 'crore' || unit === 'cr' ? 10000000 : unit ? 100000 : amount > 100000 ? 1 : 100000);
}

export function searchProperties(filters = {}, listings = properties) {
  const text = (filters.query || '').trim().toLowerCase();
  const bedrooms = text.match(/\b(\d+)\s*(?:bhk|bed(?:room)?s?)\b/);
  const city = locations.find((item) => text.includes(item.city.toLowerCase()))?.city;
  const type = ['Apartment', 'Villa', 'House', 'Studio'].find((item) => text.includes(item.toLowerCase()));
  const listingType = /\b(rent|rental|lease)\b/.test(text) ? 'Rent' : /\b(sale|buy|purchase)\b/.test(text) ? 'Sale' : '';
  const amenities = ['parking', 'garden', 'balcony', 'lift', 'gym', 'security'].filter((item) => text.includes(item));
  const budget = readBudget(text);
  const hasTextFilters = Boolean(bedrooms || city || type || listingType || amenities.length || budget !== null);

  return listings.filter((home) => {
    if (filters.city && home.city !== filters.city) return false;
    if (filters.type && home.propertyType !== filters.type) return false;
    if (filters.listingType && home.listingType !== filters.listingType) return false;
    if (filters.budget === 'under50' && (home.listingType !== 'Sale' || home.price >= 5000000)) return false;
    if (filters.budget === '50to100' && (home.listingType !== 'Sale' || home.price < 5000000 || home.price > 10000000)) return false;
    if (filters.budget === 'over100' && (home.listingType !== 'Sale' || home.price <= 10000000)) return false;
    if (filters.budget === 'rent35' && (home.listingType !== 'Rent' || home.price > 35000)) return false;
    if (city && home.city !== city) return false;
    if (type && home.propertyType !== type) return false;
    if (listingType && home.listingType !== listingType) return false;
    if (bedrooms && home.bedrooms < Number(bedrooms[1])) return false;
    if (budget !== null && home.price > budget) return false;
    if (!amenities.every((item) => home.amenities.some((feature) => feature.toLowerCase().includes(item)))) return false;
    if (text && !hasTextFilters) {
      return [home.title, home.locality, home.city, home.propertyType, ...home.amenities].join(' ').toLowerCase().includes(text);
    }
    return true;
  });
}
