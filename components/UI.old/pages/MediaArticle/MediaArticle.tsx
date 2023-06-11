'use client';

// import { useRouter } from 'next/navigation';
import { mediaCards } from '@/common/mockData';

import { Tag } from '../../core/Tag';
// import { Footer } from '../Footer';

// import arrowRight from './arrowRight.svg';

import classes from './MediaArticle.module.scss';

interface Props {
  id: string;
}

export function MediaArticle({ id }: Props) {
  // const router = useRouter();
  const currentArticle = mediaCards.find((media) => media.id === id);
  const tags = currentArticle?.tags.slice(0, 2);

  return (
    <>
      {
        currentArticle && (
          <div className={classes.media}>

            {currentArticle.hasImage && (
              <div
                className={classes.media__img}
                style={{
                  backgroundImage: `url("${currentArticle.imageUrl}")`,
                }}
              />
            )}

            <div className={classes.media__content}>

              <div className={classes.media__additional}>

                <span className={classes.media__additional_txt}>
                  {currentArticle.author}
                </span>

                <span className={classes.media__additional_txt}>
                  {currentArticle.date}
                </span>

              </div>

              <div
                className={classes.media__title}
                dangerouslySetInnerHTML={{ __html: currentArticle.title }}
              />

              <div className={classes.media__tags}>

                {
                  !tags ? null : tags.map((tag, index) => (
                    <Tag
                      key={tag}
                      withBackground={index === 0}
                      text={tag}
                    />
                  ))
                }

              </div>

              <div
                className={classes.media__article}
                dangerouslySetInnerHTML={{ __html: currentArticle.text }}
              />

            </div>

            {/* <Footer
              classname={classes.media__footer}
            >

              <button
                type="button"
                className={classes.media__footer_btn_back}
                onClick={() => window.history.back()}
              >
                <img src={arrowRight} alt="back" />
                Назад
              </button>

              <button
                type="button"
                className={classes.media__footer_btn_main}
                onClick={() => router.push('/')}
              >
                На главную
              </button>

            </Footer> */}

          </div>
        )
      }
      <div />
    </>
  );
}
