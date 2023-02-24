import montenegro from './images/montenegro.jpg';

export const countryCards : {
  id: string,
  countryName: string,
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
