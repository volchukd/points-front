import React from 'react';

import { QuestCard } from '../QuestCard/QuestCard';

import classes from './QuestGroup.module.scss';

interface Props {
  title: string;
  cards: {
    id: string;
    description: string;
    subquest?: {
      id: string;
      description: string;
      done: boolean;
    }[]
  }[];
}

export function QuestGroup({ title, cards }: Props) {
  return (
    <div>
      <h2 className={classes.questGroup__title}>{title}</h2>
      <div className={classes.questGroup__quests}>
        {cards.map(({ id, description }) => (
          <QuestCard key={id} id={id} description={description} />
        ))}
      </div>
    </div>
  );
}
