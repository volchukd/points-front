import React from 'react';

import {
  useRoutes,
  RouteObject,
} from 'react-router-dom';

import { Main } from '../Main';
import { MediaPage } from '../MediaPage';
import { MediaArticle } from '../MediaArticle';
import { OnBoarding } from '../OnBoarding';
import { CountryPage } from '../OnBoarding/CountryPage/CountryPage';
import { Country } from '../OnBoarding/Country/Country';

// eslint-disable-next-line no-shadow
enum MainRoutes {
  MAIN = '/',
  MEDIA = '/media',
  MEDIAARTICLE = '/media-article/:id',
  ONBOARDING = '/onboarding',
  COUNTRY = '/country/:countryName',
  SELECTCOUNTRY = '/select-country'
}

export const routes: RouteObject[] = [
  {
    path: MainRoutes.MAIN,
    element: <Main />,
  },
  {
    path: MainRoutes.MEDIA,
    element: <MediaPage />,
  },
  {
    path: MainRoutes.MEDIAARTICLE,
    element: <MediaArticle />,
  },
  {
    path: MainRoutes.ONBOARDING,
    element: <OnBoarding />,
  },
  {
    path: MainRoutes.COUNTRY,
    element: <CountryPage />,
  },
  {
    path: MainRoutes.SELECTCOUNTRY,
    element: <Country />,
  },
];

export const Router = () => useRoutes(routes);
