'use client';

// import { storiesData } from '@/common/mockData';
import { pageQuestProgress } from '@/common/mockData/Quests/pageQuestProgress';
import { Button } from '@/components/UI/atoms/Button';
// import { Slider } from '@/components/UI/atoms/Slider';
import { ContainerCard } from '@/components/UI/molecules/ContainerCard';
import { ActiveQuests } from '@/components/UI/organisms/ActiveQuests/ActiveQuests';
// import { StoryCard } from '@/components/UI/organisms/StoryCard';

// const stories = storiesData.map((item) => (
//   <StoryCard img={item.img} unviewed={item.isActive} />
// ));

export default function Page() {
  const progress = true;
  return (
    <>
      {/* <Slider>{stories}</Slider> */}
      {progress ? (
        <ContainerCard title={pageQuestProgress.title} indented={false}>
          <ActiveQuests data={pageQuestProgress} />
        </ContainerCard>
      ) : (
        <ContainerCard
          title="Пора переезжать!"
          description="Расскажем по пунктам,
        как безопасно переехать в новое место"
        >
          <Button text="Начать" variant="secondary" />
        </ContainerCard>
      )}
    </>
  );
}
