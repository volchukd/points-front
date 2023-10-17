'use client';

import { redirect, usePathname } from 'next/navigation';

export default function Page() {
  const residencePermitId = localStorage.getItem('residencePermitId');

  const pathName = usePathname();

  const isLinkNotValid =
    residencePermitId !== null && !pathName.endsWith(residencePermitId);

  return isLinkNotValid ? (
    redirect(`${pathName}/${residencePermitId}`)
  ) : (
    <div />
  );
}
