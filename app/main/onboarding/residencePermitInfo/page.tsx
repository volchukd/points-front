'use client';

import { useSearchParams } from 'next/navigation';

import { residencePermitInfo } from '@/app/onboarding/config';
import { ResidencePermitInfo } from '@/components/UI/organisms/ResidencePermitInfo';

export default function Page() {
  const searchParams = useSearchParams();

  const residencePermitId = searchParams.get('residence');

  const currentResidencePermit =
    residencePermitInfo.find((permit) => permit.id === residencePermitId) ??
    residencePermitInfo[0];

  return <ResidencePermitInfo residencePermit={currentResidencePermit} />;
}
