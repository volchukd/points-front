import React from 'react';

import {
  useRoutes,
  RouteObject,
} from 'react-router-dom';

import { Main } from '../Main';
import { MediaPage } from '../MediaPage';
import { MediaArticle } from '../MediaArticle';

// eslint-disable-next-line no-shadow
enum MainRoutes {
  MAIN = '/',
  MEDIA = '/media',
  MEDIAARTICLE = '/media-article/:id',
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
];

export const Router = () => useRoutes(routes);
