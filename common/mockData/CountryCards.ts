export const countryCards: {
  id: string;
  countryName: string;
  countryEnglishName: string;
  townName: string;
  imageUrl: string;
  parameters: {
    flightCost: number;
    foodCost: number;
    flatCost: number;
    weather: string;
    pet: number;
  };
}[] = [
  {
    id: 'montenegro',
    countryName: 'Черногория',
    countryEnglishName: 'montenegro',
    townName: 'Будва',
    imageUrl: '/images/media/montenegro.jpg',
    parameters: {
      flightCost: 500,
      foodCost: 390,
      flatCost: 700,
      weather: '+28',
      pet: 5,
    },
  },
  {
    id: 'turkey',
    countryName: 'Турция',
    countryEnglishName: 'turkey',
    townName: 'Стамбул',
    imageUrl: '/images/media/montenegro.jpg',
    parameters: {
      flightCost: 300,
      foodCost: 500,
      flatCost: 1000,
      weather: '+28',
      pet: 6,
    },
  },
  {
    id: 'kazakhstan astana',
    countryName: 'Казахстан',
    countryEnglishName: 'kazakhstan',
    townName: 'Астана',
    imageUrl: '/images/media/montenegro.jpg',
    parameters: {
      flightCost: 300,
      foodCost: 500,
      flatCost: 1000,
      weather: '+28',
      pet: 6,
    },
  },
  {
    id: 'kazakhstan almaty',
    countryName: 'Казахстан',
    countryEnglishName: 'kazakhstan',
    townName: 'Алматы',
    imageUrl: '/images/media/montenegro.jpg',
    parameters: {
      flightCost: 300,
      foodCost: 500,
      flatCost: 1000,
      weather: '+28',
      pet: 6,
    },
  },
];
