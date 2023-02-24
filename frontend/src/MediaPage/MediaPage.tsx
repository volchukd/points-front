import React from 'react';

import arrowRight from './arrowRight.svg';
import { Countries } from './Countries';
import { actualData } from '../mockData';

import classes from './MediaPage.module.scss';
import { Actual } from './Actual';
import { Move } from './Move';
import { Footer, Menu } from '../Footer';

export function MediaPage() {
  return (
    <>
      <div className={classes.media__layout}>

        <div className={classes.media}>

          <div className={classes.media__countries}>

            <h2 className={classes.media__title}>

              <span className={classes.media__title_txt}>
                Страны
              </span>

              <img src={arrowRight} alt="country" />

            </h2>

            <Countries
              countryStoriesData={actualData}
            />

          </div>

          <div className={classes.media__actual}>

            <h2 className={classes.media__title}>
              <span className={classes.media__title_txt}>
                Актуальное
              </span>
              <img src={arrowRight} alt="actual" />
            </h2>

            <Actual
              actualCardsData={actualData}
            />

          </div>

          <div className={classes.media__move}>

            <h2 className={classes.media__title}>
              <span className={classes.media__title_txt}>
                Переезд
              </span>
              <img src={arrowRight} alt="relocate" />
            </h2>

            <Move
              moveStoriesData={actualData}
            />

          </div>

        </div>

      </div>
      <Footer>
        <Menu />
      </Footer>
    </>
  );
}
