'use client';

import { useEffect, useState } from 'react';

import { useRouter } from 'next/navigation';

import { storiesData } from '@/common/mockData';
import { pageQuestProgress } from '@/common/mockData/Quests/pageQuestProgress';
import { Button } from '@/components/UI/atoms/Button';
import { Slider } from '@/components/UI/atoms/Slider';
import { ContainerCard } from '@/components/UI/molecules/ContainerCard';
import { ActiveQuests } from '@/components/UI/organisms/ActiveQuests/ActiveQuests';
import { StoryCard } from '@/components/UI/organisms/StoryCard';

import classes from './main.module.scss';

const stories = storiesData.map((item) => (
  <StoryCard img={item.img} unviewed={item.isActive} key={item.id} />
));

export default function Page() {
  const [isQuestComplete, setIsQuestComplete] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onboardingComplete = localStorage.getItem('onboardingComplete');
    setIsQuestComplete(onboardingComplete === 'true');

    if (onboardingComplete === 'true') {
      localStorage.setItem('onboardingComplete', 'false');
    }
  }, []);

  return (
    <div className={classes.main}>
      <Slider>{stories}</Slider>
      {isQuestComplete ? (
        <ContainerCard title={pageQuestProgress.title} indented={false}>
          <ActiveQuests data={pageQuestProgress} />
        </ContainerCard>
      ) : (
        <ContainerCard
          title="Пора переезжать!"
          description="Расскажем по пунктам,
        как безопасно переехать в новое место"
        >
          <Button
            text="Начать"
            variant="secondary"
            onClick={() => router.push('main/onboarding/chooseCountry')}
          />
        </ContainerCard>
      )}
    </div>
  );
}
