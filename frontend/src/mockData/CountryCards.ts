import montenegro from './images/montenegro.jpg';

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
    id: 'Qe4Ujyz4Af7dDAGXNHQbX',
    countryName: 'Черногория',
    countryEnglishName: 'montenegro',
    townName: 'Бар',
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
    id: 'PxNZncg55Fz25y8KkkwEc',
    countryName: 'Грузия',
    countryEnglishName: 'georgia',
    townName: 'Тиблиси',
    imageUrl: montenegro,
    parameters: {
      flightCost: 200,
      foodCost: 460,
      flatCost: 800,
      weather: '+23',
      pet: 7,
    },
  },
  {
    id: 'kRRrPBt2Sw4sPEwy4yx9N',
    countryName: 'Армения',
    countryEnglishName: 'armenia',
    townName: 'Ереван',
    imageUrl: montenegro,
    parameters: {
      flightCost: 200,
      foodCost: 350,
      flatCost: 600,
      weather: '+24',
      pet: 4,
    },
  },
  {
    id: '9VZFG83uq2HkLVDjkEqEY',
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
];
