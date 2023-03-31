import React from 'react';

import {
  useRoutes,
  RouteObject,
} from 'react-router-dom';

import { Main } from '../Main';
import { Dashboard } from '../Dashboard';
import { MediaPage } from '../MediaPage';
import { QuestPage, Quest } from '../QuestPage';
import { ProfilePage } from '../ProfilePage';
import { MediaArticle } from '../MediaArticle';
import { OnBoarding } from '../OnBoarding';
import { CountryPage } from '../OnBoarding/CountryPage/CountryPage';
import { Country } from '../OnBoarding/Country/Country';
import { SubquestPage } from '../QuestPage/SubquestPage/SubquestPage';

// eslint-disable-next-line no-shadow
enum MainRoutes {
  MAIN = '/',
  DASHBOARD = '/',
  SERVICES = '/services',
  QUESTS = '/quests',
  QUEST = '/quests/:questId',
  SUBQUEST = '/subquest/:id',
  MEDIA = '/media',
  PROFILE = '/profile',
  MEDIAARTICLE = '/media-article/:id',
  ONBOARDING = '/onboarding',
  COUNTRY = '/country/:countryName',
  SELECTCOUNTRY = '/select-country'
}

export const routes: RouteObject[] = [
  {
    path: MainRoutes.MAIN,
    element: <Main />,
    children: [
      {
        path: MainRoutes.DASHBOARD,
        element: <Dashboard />,
      },
      {
        path: MainRoutes.SERVICES,
        element: <Country displayHeader={false} />,
      },
      {
        path: MainRoutes.QUESTS,
        element: <QuestPage />,
      },
      {
        path: MainRoutes.QUEST,
        element: <Quest />,
      },
      {
        path: MainRoutes.MEDIA,
        element: <MediaPage />,
      },
      {
        path: MainRoutes.PROFILE,
        element: <ProfilePage />,
      },
    ],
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
  {
    path: MainRoutes.SUBQUEST,
    element: <SubquestPage />,
  },
];

export const Router = () => useRoutes(routes);
