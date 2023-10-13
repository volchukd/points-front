export enum EOnBoardingNavLinks {
  chooseCountry = 'chooseCountry',
  country = 'country',
  chooseResidencePermit = 'residencePermitInfo',
  questions = 'questions',
}

export interface IOnboardingPageWithOrder {
  link: string;
  order: number;
}
