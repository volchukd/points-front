import React from 'react';

import { IResidencePermitCard } from '@/common/types/country';
<<<<<<< HEAD
import { ResidencePermitCard } from '@/components/UI/atoms/ResidencePermitCard';
=======

import { ResidencePermitCard } from '../../../molecules/ResidencePermitCard';
>>>>>>> a16b2ea8431dbcf9aa79541f977a881a9ac84449

interface IProps {
  residencePermitCard: IResidencePermitCard;
}

export function ResidencePermit({ residencePermitCard }: IProps) {
  const { title, description, cost, amountOfDays, requirements } =
    residencePermitCard;

  return (
    <ResidencePermitCard
      title={title}
      description={description}
      cost={cost}
      amountOfDays={amountOfDays}
      requirements={requirements}
      details="Подробнее о ВНЖ"
    />
  );
}
