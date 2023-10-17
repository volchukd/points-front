'use client';

import { residencePermitInfo } from '@/app/main/onboarding/config';
import { ResidencePermitInfo } from '@/components/UI/organisms/ResidencePermitInfo';

interface IProps {
  params: {
    residencePermitId: string;
  };
}

export default function Page({ params: { residencePermitId } }: IProps) {
  const currentResidencePermit =
    residencePermitInfo.find((permit) => permit.id === residencePermitId) ??
    residencePermitInfo[0];

  return <ResidencePermitInfo residencePermit={currentResidencePermit} />;
}
