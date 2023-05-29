'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

import { Slider } from '../common/Slider';
import { Stories } from './Stories/Stories';
import { Actual } from './Actual';
import { Services } from './Services';
import { Header } from './Header/Header';
import { Quest } from './Quest/Quest';
import { QuestCard, SubquestCard, useQuest } from '../Quest';

import {
  mediaCardsCountries,
  storiesData,
  servicesData,
  countriesData,
} from '../mockData';

import classes from './Dashboard.module.scss';

const stories = storiesData.map((item) => (
  <Stories
    img={item.img}
    key={item.id}
    isActive={item.isActive}
  />
));

export function Dashboard() {
  const router = useRouter();

  const defaultQuestData = {
    title: 'Переезд',
    description: 'Проведем за руку по всем задачам для переезда и первого времени в новом месте',
    action: () => router.push('/onboarding'),
  };

  const [countryId, setCountryId] = useState('');

  useEffect(() => {
    setCountryId(localStorage.getItem('countryName') || '');
  }, [])


  const countryName = countriesData.find((item) => item.id === countryId)?.title;

  const { questData } = useQuest();

  const group = questData.find((item) => !item.done);

  const quests = group?.quests.slice(0, 2);

  const uncompletedQuests = quests?.map((item) => ({
    ...item,
    subquests: !item.subquests ? undefined : [item.subquests.find((subquest) => !subquest.done)],
  }));

  return (
    <div className={classes.dashboard}>
      <div className={classes.dashboard__header}>
        {/* <Header /> */}
      </div>
      <div className={classes.dashboard__stories}>
        <Slider elements={stories} />
      </div>
      <div className={classes.dashboard__quest}>
        <Quest
          title={countryName || defaultQuestData.title}
          description={defaultQuestData.description}
          action={defaultQuestData?.action}
          content={countryId && (
            <div className={classes.dashboard__questGroupsWrapper}>
              {quests?.map((item) => {
                const subquest = item.subquests?.find((el) => !el.done);
                return (
                  <div key={item.id} className={classes.dashboard__questGroup}>
                    <QuestCard
                      id={item.id}
                      description={item.description}
                      count={item.subquests?.length ?? 0}
                      progress={
                        item.subquests?.reduce((res, el) => (el.done ? res + 1 : res), 0) ?? 0
                      }
                      action={() => router.push(`/quests/${item.id}`)}
                      block={false}
                    />
                    {!subquest ? null : (
                      <SubquestCard
                        description={subquest.description}
                        done={false}
                        action={() => router.push(`/subquest/${subquest.id}`)}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          )}
        />
      </div>
      <div className={classes.dashboard__actual}>
        <Actual data={mediaCardsCountries} />
      </div>
      <div className={classes.dashboard__services}>
        <Services data={servicesData} />
      </div>
    </div>
  );
}
