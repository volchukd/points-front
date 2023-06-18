import Image from 'next/image';
// import { useNavigate } from 'react-router-dom';
import { Tag } from '../Tag';

import classes from './BigInfoCard.module.scss';

interface Props {
  title: string;
  img: string;
  tags?: string[];
  // articleId: string;
}

export function BigInfoCard(
  {
    title,
    img,
    tags,
    // articleId,
  }: Props,
) {
  // const navigate = useNavigate();
  const croppedTags = tags?.slice(0, 2);
  // if (tags && tags.length > 2) {
  //   croppedTags?.push('ещё теги');
  // }
  return (
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions
    <div
      className={classes.infoCard}
    // onClick={() => navigate(`/media-article/${articleId}`)}
    // onKeyDown={() => navigate(`/media-article/${articleId}`)}
    >
      <Image
        src={img}
        alt={title}
        className={classes.infoCard__pic}
        width={200}
        height={200}
      />

      <div className={classes.infoCard__content}>

        <h2
          className={classes.infoCard__title}
          dangerouslySetInnerHTML={{ __html: title }}
        />

        <div className={classes.infoCard__tags}>

          {
            croppedTags?.length && croppedTags.map((tag, index) => (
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
