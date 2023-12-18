'use client';

// import { storiesData } from '@/common/mockData';
import { pageQuestProgress } from '@/common/mockData/Quests/pageQuestProgress';
import { Button } from '@/components/UI/atoms/Button';
// import { Slider } from '@/components/UI/atoms/Slider';
// import { ActiveQuests } from '@/components/UI/molecules/ActiveQuests/ActiveQuests';
import { ContainerCard } from '@/components/UI/molecules/ContainerCard';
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
          {/*<ActiveQuests data={pageQuestProgress} />*/}
          quests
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
