import React from 'react';

import {
  useRoutes,
  RouteObject,
} from 'react-router-dom';

import { Main } from '../Main';
import { CountryPage } from '../OnBoarding/CountryPage/CountryPage';

// eslint-disable-next-line no-shadow
enum MainRoutes {
  MAIN = '/',
  COUNTRY = '/country/:countryName'
}

export const routes: RouteObject[] = [
  {
    path: MainRoutes.MAIN,
    element: <Main />,
  },
  {
    path: MainRoutes.COUNTRY,
    element: <CountryPage />,
  },
];

export const Router = () => useRoutes(routes);
