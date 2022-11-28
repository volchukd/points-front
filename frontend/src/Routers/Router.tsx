import React from 'react';

import {
  useRoutes,
  RouteObject,
} from 'react-router-dom';

import { Main } from '../Main';

// eslint-disable-next-line no-shadow
enum MainRoutes {
    MAIN = '/',
}

export const routes: RouteObject[] = [
  {
    path: MainRoutes.MAIN,
    element: <Main />,
  },
];

export const Router = () => useRoutes(routes);
