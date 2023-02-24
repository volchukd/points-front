import React from 'react';

import {
  useRoutes,
  RouteObject,
} from 'react-router-dom';

import { Main } from '../Main';
import { MediaPage } from '../MediaPage';

// eslint-disable-next-line no-shadow
enum MainRoutes {
  MAIN = '/',
  MEDIA = '/media'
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
];

export const Router = () => useRoutes(routes);
