'use client';

import { useMediaQuery } from '@mantine/hooks';
import { useRouter } from 'next/navigation';

import { useQuestProgress } from '@/common/hooks/useQuestProgress';
import { quests, subquests, tasks } from '@/common/mockData/quest';
import type { ITaskProgress } from '@/common/mockData/quest/types';
import { Breadcrumbs } from '@/components/UI/atoms/Breadcrumbs';
import { Icon32Px } from '@/components/UI/atoms/Icon32Px';
import { ProgressPoints } from '@/components/UI/atoms/ProgressPoints/ProgressPoints';
import { SubquestState } from '@/components/UI/atoms/SubquestState';
import { Text } from '@/components/UI/atoms/Text';
import { Subquest } from '@/components/UI/molecules/Subquest';
import { Task } from '@/components/UI/molecules/Task';
import { TopNavBar } from '@/components/UI/molecules/TopNavBar';

import classes from './quest.module.scss';

export default function Quests() {
  const router = useRouter();

  const isDesktop = useMediaQuery('(min-width: 768px)');

  const { progress } = useQuestProgress();

  const data = getData(progress);

  function onBack() {
    router.back();
  }

  const progressPointsSteps = data.subquestGroups.map((group) => ({
    title: group.title,
    count:
      group.subquests.reduce(
        (acc, subquest) => acc + subquest.tasks.length,
        0,
      ) || 1,
    progress: group.subquests.reduce(
      (acc, subquest) => acc + subquest.progress,
      0,
    ),
  }));

  return (
    <>
      <div className={classes.topNavBar}>
        <TopNavBar title={data.title} onBack={() => router.back()} />
      </div>

      <div className={classes.breadcrumbs}>
        <button onClick={onBack}>
          <Icon32Px name="arrowBack" />
        </button>
        <Breadcrumbs breadcrumbs={[{ text: 'Квест: Переезд' }]} />
      </div>

      <div className={classes.questWrapper}>
        <ProgressPoints steps={progressPointsSteps} />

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
                  tasks={
                    isDesktop &&
                    subquest.tasks.map((task) => (
                      <Task
                        key={task.id}
                        status={task.status ?? 'available'}
                        title={task.title}
                        onClick={() => router.push(`/main/task/${task.id}`)}
                      />
                    ))
                  }
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function getData(progress: ITaskProgress[]) {
  // вообще квест должен искаться динамически, сейчас открывается только переезд
  const quest = quests[0];

  return {
    id: quest.id,
    title: quest.title,
    subquestGroups: quest.subquestGroups.map((subquestGroup) => ({
      id: subquestGroup.id,
      title: subquestGroup.title,
      subquests: getSubquestsData(subquestGroup.subquests, progress),
    })),
  };
}

function getSubquestsData(ids: Set<string>, progress: ITaskProgress[]) {
  const currentSubquests = subquests.filter((subquest) => ids.has(subquest.id));

  return currentSubquests.map((subquest) => {
    const currentTasks = tasks.filter((task) => subquest.tasks.has(task.id));

    let subquestProgress = 0;

    const currentTasksWithStatus = currentTasks.map((task) => {
      const status = progress.find(({ taskId }) => taskId === task.id)?.status;

      if (status === 'finished') {
        subquestProgress += 1;
      }

      return { ...task, status };
    });

    return {
      ...subquest,
      tasks: currentTasksWithStatus,
      progress: subquestProgress,
      count: subquest.tasks.size,
    };
  });
}
