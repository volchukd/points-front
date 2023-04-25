import React, { useEffect } from 'react';

import { CountryPage } from '../../components/OnBoarding/CountryPage/CountryPage';

export async function getServerSideProps(context) {
  return {
    props: {}, // will be passed to the page component as props
  }
}

export default function Country() {
  return <CountryPage />
}
