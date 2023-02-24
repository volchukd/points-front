import React from 'react';

import { useNavigate } from 'react-router-dom';
import { Tag } from '../Tag';

import { mediaArticles } from '../../mockData';

import classes from './BigInfoCard.module.scss';

interface Props {
  title: string;
  img: string;
  tags?: string[],
  atrIndex?: number,
}

export function BigInfoCard(
  {
    title,
    img,
    tags,
    atrIndex = 0,
  }: Props,
) {
  const navigate = useNavigate();
  const currentArticle = mediaArticles[atrIndex];
  return (
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions
    <div
      className={classes.infoCard}
      onClick={() => navigate(`/media-article/${currentArticle.id}`)}
      onKeyDown={() => navigate(`/media-article/${currentArticle.id}`)}
    >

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
                key={tag}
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
