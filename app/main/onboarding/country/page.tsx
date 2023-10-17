'use client';

import { useEffect, useState } from 'react';

import { redirect, usePathname } from 'next/navigation';

export default function Page() {
  const [countryId, setCountryId] = useState('');

  useEffect(() => {
    const newCountryId = localStorage.getItem('country');
    setCountryId(newCountryId ?? '');
  }, []);

  const pathName = usePathname();

  const isLinkNotValid = countryId !== null && !pathName.endsWith(countryId);

  return isLinkNotValid ? redirect(`${pathName}/${countryId}`) : <div />;
}
