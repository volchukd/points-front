// Country Page

export interface ICountry {
  id: string;
  name: string;
  image: string;
  about: ICountryAbout;
  residencePermits: IResidencePermitCard[];
}

// Residence permit detailed

export interface IResidencePermitInfo {
  id: string;
  title: string;
  description: string;
  params: IResidencePermitParam[];
}

export interface IResidencePermitParam {
  description: string;
  icon?: string;
}

// Residence permit card

export interface IResidencePermitCard {
  id: string;
  title: string;
  description: string;
  cost: string;
  amountOfDays: string;
  requirements: string;
}

// Country About

export interface ICountryAbout {
  description: string;
  parameters: ICountryAboutParameters[];
}

export interface ICountryAboutParameters {
  title: string;
  parameter: string;
}
