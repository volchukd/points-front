import React from 'react';
import { Router } from './Routers/Router';
import { Menu } from './Footer';

import './reset.css';
import './root.css';

function App() {
  return (
    <>
      <Router />

      <Menu />

    </>

  );
}

export default App;
