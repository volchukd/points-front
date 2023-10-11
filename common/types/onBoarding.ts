export enum EOnBoardingNavLinks {
  chooseCountry = 'chooseCountry',
  country = 'country',
  chooseResidencePermit = 'residencePermitInfo',
  questions = 'questions',
}

export interface IOnboardingPage {
  link: string;
  order: number;
}
