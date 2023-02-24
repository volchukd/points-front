import React from 'react';

import classes from './BigInfoCard.module.scss';
import { Tag } from '../Tag';

interface Props {
  title: string;
  img: string;
  tags?: string[],
}

export function BigInfoCard(
  {
    title,
    img,
    tags,
  }: Props,
) {
  return (
    <div className={classes.infoCard}>

      <div
        className={classes.infoCard__pic}
        style={{
          backgroundImage: `url("${img}")`,
        }}
      />

      <div className={classes.infoCard__content}>

        <h2 className={classes.infoCard__title}>
          { title }
        </h2>

        <div className={classes.infoCard__tags}>

          {
            tags?.length && tags.map((tag, index) => (
              <Tag
                withBackground={index === 0}
                text={tag}
              />
            ))
          }

        </div>

      </div>

    </div>
  );
}
