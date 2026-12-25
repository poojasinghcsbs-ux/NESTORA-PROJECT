const asset = (path) => import.meta.env.BASE_URL + path;

export const properties = [
  {
    id: 'bhopal-courtyard', title: 'Courtyard Residence', city: 'Bhopal', state: 'MP',
    locality: 'Arera Colony', price: 8500000, listingType: 'Sale', propertyType: 'Villa',
    bedrooms: 3, bathrooms: 3, area: 1450,
    image: asset('reference/property-bhopal.png'),
    amenities: ['Garden', 'Covered parking', 'Balcony'],
    description: 'A contemporary family villa with open living spaces, a private garden and generous natural light.',
  },
  {
    id: 'indore-terrace', title: 'Terrace Apartments', city: 'Indore', state: 'MP',
    locality: 'Vijay Nagar', price: 4500000, listingType: 'Sale', propertyType: 'Apartment',
    bedrooms: 2, bathrooms: 2, area: 980,
    image: asset('reference/property-indore.png'),
    amenities: ['Lift', 'Security', 'Parking'],
    description: 'A well-connected apartment with a practical layout, shared facilities and bright rooms.',
  },
  {
    id: 'pune-residence', title: 'Pune Corner Home', city: 'Pune', state: 'MH',
    locality: 'Koregaon Park', price: 32000, listingType: 'Rent', propertyType: 'House',
    bedrooms: 2, bathrooms: 2, area: 850,
    image: asset('reference/property-pune.png'),
    amenities: ['Balcony', 'Parking', 'Garden'],
    description: 'A compact rental home with a comfortable living area and a quiet outdoor setting.',
  },
  {
    id: 'bhopal-aster', title: 'Aster Apartment', city: 'Bhopal', state: 'MP',
    locality: 'MP Nagar', price: 5200000, listingType: 'Sale', propertyType: 'Apartment',
    bedrooms: 2, bathrooms: 2, area: 1120,
    image: asset('images/photo-1600210492493-0946911123ea.jpg'),
    amenities: ['Balcony', 'Lift', 'Parking'],
    description: 'A bright apartment with a flexible layout and easy access to everyday essentials.',
  },
  {
    id: 'indore-garden', title: 'Garden House', city: 'Indore', state: 'MP',
    locality: 'Scheme 78', price: 9200000, listingType: 'Sale', propertyType: 'Villa',
    bedrooms: 3, bathrooms: 3, area: 1780,
    image: asset('images/photo-1600047509807-ba8f99d2cdde.jpg'),
    amenities: ['Garden', 'Parking', 'Security'],
    description: 'A spacious villa with a private garden, parking and an open-plan living area.',
  },
  {
    id: 'pune-light', title: 'Lakeside Light', city: 'Pune', state: 'MH',
    locality: 'Baner', price: 7100000, listingType: 'Sale', propertyType: 'Apartment',
    bedrooms: 3, bathrooms: 2, area: 1350,
    image: asset('images/photo-1600607687939-ce8a6c25118c.jpg'),
    amenities: ['Balcony', 'Lift', 'Gym'],
    description: 'A contemporary apartment with wide windows and a quiet, comfortable interior.',
  },
];

export function formatPrice(price, listingType) {
  if (listingType === 'Rent') return '₹' + price.toLocaleString('en-IN') + ' / month';
  if (price >= 10000000) return '₹' + (price / 10000000).toLocaleString('en-IN', { maximumFractionDigits: 1 }) + ' Cr';
  return '₹' + (price / 100000).toLocaleString('en-IN', { maximumFractionDigits: 1 }) + ' Lakh';
}
