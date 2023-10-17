'use client';

import { redirect, usePathname } from 'next/navigation';

export default function Page() {
  const countryId = localStorage.getItem('country');

  const pathName = usePathname();

  const isLinkNotValid = countryId !== null && !pathName.endsWith(countryId);

  return isLinkNotValid ? redirect(`${pathName}/${countryId}`) : <div />;
}
