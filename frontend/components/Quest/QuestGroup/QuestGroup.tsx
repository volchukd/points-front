import React from 'react';
// import { useNavigate } from 'react-router-dom';

import { QuestCard } from '../QuestCard/QuestCard';

import classes from './QuestGroup.module.scss';

interface Props {
  title: string;
  cards: {
    id: string;
    description: string;
    subquests?: {
      id: string;
      description: string;
      done?: boolean;
    }[]
  }[];
}

export function QuestGroup({ title, cards }: Props) {
  // const navigate = useNavigate();
  return (
    <div>
      <h2 className={classes.questGroup__title}>{title}</h2>
      <div className={classes.questGroup__quests}>
        {cards.map(({ id, description, subquests }) => {
          const progress = subquests?.reduce((count, el) => (el?.done ? count + 1 : count), 0);
          return (
            <QuestCard
              key={id}
              id={id}
              description={description}
              block={false}
              count={subquests?.length ?? 0}
              progress={progress ?? 0}
            // action={() => navigate(`/quests/${id}`)}
            />
          );
        })}
      </div>
    </div>
  );
}
