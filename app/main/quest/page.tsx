'use client';

// вообще квест должен искаться динамически, сейчас открывается только переезд

import { useRouter } from 'next/navigation';

import { useQuestProgress } from '@/common/hooks/useQuestProgress';
import { quests, subquests } from '@/common/mockData/quest';
import type { ITaskProgress } from '@/common/mockData/quest/types';
import { SubquestState } from '@/components/UI/atoms/SubquestState';
import { Text } from '@/components/UI/atoms/Text';
import { Subquest } from '@/components/UI/molecules/Subquest';
import { TopNavBar } from '@/components/UI/molecules/TopNavBar';

import classes from './quest.module.scss';

export default function Quests() {
  const router = useRouter();

  const quest = quests[0];

  const { progress } = useQuestProgress();

  const data = {
    id: quest.id,
    title: quest.title,
    subquestGroups: quest.subquestGroups.map((subquestGroup) => ({
      id: subquestGroup.id,
      title: subquestGroup.title,
      subquests: getSubquests(subquestGroup.subquests, progress),
    })),
  };

  return (
    <>
      <TopNavBar title={data.title} onBack={() => router.back()} />
      <div className={classes.questWrapper}>
        {data.subquestGroups.map((subquestGroup) => (
          <div key={subquestGroup.id}>
            <Text as="h2" color="black" variant="h2">
              {subquestGroup.title}
            </Text>
            <div className={classes.subquestsWrapper}>
              {subquestGroup.subquests.map((subquest) => (
                <Subquest
                  key={subquest.id}
                  title={subquest.title}
                  state={
                    <SubquestState
                      type={subquest.id === '1' ? 'actual' : 'unavailable'}
                      amountOfDoneTasks={subquest.progress}
                      amountOfTasksToDo={subquest.count}
                    />
                  }
                  onClick={() => router.push(`/main/subquest/${subquest.id}`)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function getSubquests(ids: Set<string>, progress: ITaskProgress[]) {
  return subquests
    .filter((subquest) => ids.has(subquest.id))
    .map((subquest) => ({
      ...subquest,
      progress: progress.reduce(
        (acc, task) =>
          subquest.tasks.has(task.taskId) && task.status === 'finished'
            ? acc + 1
            : acc,
        0,
      ),
      count: subquest.tasks.size,
    }));
}
