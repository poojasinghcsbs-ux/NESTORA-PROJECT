import { properties } from '../data/properties';

const locations = [
  'Arera Colony', 'Shahpura', 'MP Nagar', 'Kolar Road',
  'Gulmohar Colony', 'Rohit Nagar', 'Shyamla Hills', 'Bhopal',
];
const amenities = [
  'parking', 'balcony', 'garden', 'furnished', 'lift',
  'security', 'courtyard', 'terrace', 'pet friendly',
];
const types = ['apartment', 'villa', 'house', 'studio'];

function readBudget(text) {
  const match = text.match(/(?:under|below|upto|up to|max(?:imum)?|less than)\s*(?:₹|rs\.?\s*)?([\d,.]+)\s*(crore|cr|lakh|lac|l)?/i);
  if (!match) return null;
  const amount = Number(match[1].replace(/,/g, ''));
  if (!Number.isFinite(amount)) return null;
  const unit = (match[2] || '').toLowerCase();
  const multiplier = unit === 'crore' || unit === 'cr' ? 10000000
    : unit ? 100000 : amount > 100000 ? 1 : 100000;
  return amount * multiplier;
}

export function searchHomes(query, listings = properties) {
  const text = query.trim().toLowerCase();
  if (!text) return listings;

  const bedrooms = text.match(/\b(\d+)\s*(?:bhk|bed(?:room)?s?)\b/i);
  const budget = readBudget(text);
  const location = locations.find((item) => text.includes(item.toLowerCase()));
  const type = types.find((item) => text.includes(item));
  const listingType = /\b(rent|rental|lease)\b/.test(text) ? 'Rent'
    : /\b(buy|sale|purchase)\b/.test(text) ? 'Buy' : '';
  const requestedAmenities = amenities.filter((item) => text.includes(item));
  const hasFilters = Boolean(bedrooms || budget !== null || location || type || listingType || requestedAmenities.length);

  return listings.filter((home) => {
    const place = (home.locality + ' ' + home.city).toLowerCase();
    const features = home.amenities.map((item) => item.toLowerCase());
    if (!hasFilters) {
      const searchable = [home.title, place, home.propertyType, home.listingType, ...features].join(' ').toLowerCase();
      return searchable.includes(text);
    }
    return (!location || place.includes(location.toLowerCase()))
      && (!bedrooms || home.bedrooms >= Number(bedrooms[1]))
      && (budget === null || home.price <= budget)
      && (!type || home.propertyType.toLowerCase() === type)
      && (!listingType || home.listingType === listingType)
      && requestedAmenities.every((item) => features.some((feature) => feature.includes(item)));
  });
}
