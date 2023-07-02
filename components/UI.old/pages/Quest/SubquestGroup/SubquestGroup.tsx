import { useRouter } from 'next/navigation';
import React from 'react';

import { ISubquest } from '@/common/types';

import { SubquestCard } from '../../../core/SubquestCard/SubquestCard';

import classes from './SubquestGroup.module.scss';

interface Props {
  title: string;
  subquests: ISubquest[];
  isBlock: boolean;
}

export function SubquestGroup({ title, subquests, isBlock }: Props) {
  const router = useRouter();
  return (
    <div>
      <h2 className={classes.subquestGroup__title}>{title}</h2>
      <div className={classes.subquestGroup__subquests}>
        {subquests.map((item) => (
          <SubquestCard
            key={item.id}
            description={item.description}
            count={item.tasks?.length ?? 0}
            progress={item.progress ?? 0}
            action={() => router.push(`/quest/subquest/${item.id}`)}
            isBlock={isBlock}
          />
        ))}
      </div>
    </div>
  );
}
