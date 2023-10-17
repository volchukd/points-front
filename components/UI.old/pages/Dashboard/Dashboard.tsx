'use client';

import { useRouter } from 'next/navigation';
import React, { useState } from 'react';

import { useQuest } from '@/common/hooks/useQuest';
import {
  mediaCardsCountries,
  storiesData,
  servicesData,
  countriesData,
} from '@/common/mockData';

import { Slider } from '../../core/Slider';
import { SubquestCard } from '../../core/SubquestCard/SubquestCard';
import { TaskCard } from '../../core/TaskCard/TaskCard';

import { Actual } from './Actual';
import { Quest } from './Quest/Quest';
import { Services } from './Services';
import { Stories } from './Stories/Stories';

import classes from './Dashboard.module.scss';
import { Button } from '@/components/UI/atoms/Button';

const stories = storiesData.map((item) => (
  <Stories img={item.img} key={item.id} isActive={item.isActive} />
));

export function Dashboard() {
  const router = useRouter();

  const defaultQuestData = {
    title: 'Переезд',
    description:
      'Проведем за руку по всем задачам для переезда и первого времени в новом месте',
    action: () => router.push('/onboarding'),
  };

  const [countryId] = useState(() => localStorage?.getItem('countryId'));
  const countryName = countriesData.find(
    (item) => item.id === countryId,
  )?.title;

  return (
    <div className={classes.dashboard}>
      <div className={classes.dashboard__header}>{/* <Header /> */}</div>
      <div className={classes.dashboard__stories}>
        <Slider elements={stories} />
      </div>

      <Button
        text="OnBoarding"
        onClick={() => router.push('/main/onboarding')}
      />

      <div className={classes.dashboard__quest}>
        {/* {countryId ? (
          <Quest
            title={countryName ?? defaultQuestData.title}
            content={countryId && <CurrentSubquests />}
          />
        ) : (
          <Quest
            title={countryName ?? defaultQuestData.title}
            description={defaultQuestData.description}
            action={defaultQuestData.action}
          />
        )} */}
      </div>
      <div className={classes.dashboard__actual}>
        <Actual data={mediaCardsCountries} />
      </div>
      <div>
        <Services data={servicesData} />
      </div>
    </div>
  );
}

function CurrentSubquests() {
  const router = useRouter();
  const { questData } = useQuest();

  const group = questData.find((item) => !item?.done);
  const subquests = group?.subquests.slice(0, 2);

  const subquestsCards = subquests?.map((subquest) => {
    const firstUncompletedTask = subquest.tasks?.find((task) => !task.done);

    return (
      <div key={subquest.id}>
        <SubquestCard
          description={subquest.description}
          count={subquest.tasks?.length ?? 0}
          progress={subquest.progress ?? 0}
          action={() => router.push(`/subquest/${subquest.id}`)}
        />
        {!firstUncompletedTask ? null : (
          <TaskCard
            description={firstUncompletedTask.description}
            done={false}
            action={() => router.push(`/task/${firstUncompletedTask.id}`)}
          />
        )}
      </div>
    );
  });

  return <div>{subquestsCards}</div>;
}
