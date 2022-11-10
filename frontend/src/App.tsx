import React from 'react';
import { Router } from './Routers/Router';
import { Menu, Footer } from './Footer';

function App() {
  return (
    <>
      <Router />

      <Footer>
        <Menu />
      </Footer>

    </>

  );
}

export default App;
