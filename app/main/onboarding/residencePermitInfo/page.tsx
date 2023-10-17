'use client';

import { useEffect, useState } from 'react';

import { redirect, usePathname } from 'next/navigation';

export default function Page() {
  const [residencePermitId, setResidencePermitId] = useState('');

  useEffect(() => {
    const newResidencePermitId = localStorage.getItem('residencePermitId');

    setResidencePermitId(newResidencePermitId ?? '');
  }, []);

  const pathName = usePathname();

  const isLinkNotValid =
    residencePermitId !== null && !pathName.endsWith(residencePermitId);

  return isLinkNotValid ? (
    redirect(`${pathName}/${residencePermitId}`)
  ) : (
    <div />
  );
}
