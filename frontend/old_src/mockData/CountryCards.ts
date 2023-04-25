import montenegro from './images/media/montenegro.jpg';

export const countryCards : {
  id: string,
  countryName: string,
  countryEnglishName: string,
  townName: string,
  imageUrl: string,
  parameters: {
    flightCost: number,
    foodCost: number,
    flatCost: number,
    weather: string,
    pet: number,
  },
}[] = [
  {
    id: 'montenegro',
    countryName: 'Черногория',
    countryEnglishName: 'montenegro',
    townName: 'Будва',
    imageUrl: montenegro,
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
    imageUrl: montenegro,
    parameters: {
      flightCost: 300,
      foodCost: 500,
      flatCost: 1000,
      weather: '+28',
      pet: 6,
    },
  },
  {
    id: 'kazakhstan',
    countryName: 'Казахстан',
    countryEnglishName: 'kazakhstan',
    townName: 'Астана',
    imageUrl: montenegro,
    parameters: {
      flightCost: 300,
      foodCost: 500,
      flatCost: 1000,
      weather: '+28',
      pet: 6,
    },
  },
  {
    id: 'kazakhstan',
    countryName: 'Казахстан',
    countryEnglishName: 'kazakhstan',
    townName: 'Алматы',
    imageUrl: montenegro,
    parameters: {
      flightCost: 300,
      foodCost: 500,
      flatCost: 1000,
      weather: '+28',
      pet: 6,
    },
  },
];
