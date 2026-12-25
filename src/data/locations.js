const asset = (path) => import.meta.env.BASE_URL + path;

export const locations = [
  { city: 'Bhopal', state: 'MP', image: asset('reference/city-bhopal.png') },
  { city: 'Indore', state: 'MP', image: asset('reference/city-indore.png') },
  { city: 'Pune', state: 'MH', image: asset('reference/city-pune.png') },
];
