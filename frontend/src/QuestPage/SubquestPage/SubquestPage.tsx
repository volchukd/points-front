import React from 'react';
import { Header } from '../../OnBoarding/Header/Header';

import { subquest } from '../../mockData/Quests';
import { ActionButton } from '../../common/ActionButton';
import classes from './SubquestPage.module.scss';

export function SubquestPage() {
  return (
    <>
      <Header text={subquest[0].description} />
      <div className={classes.subquest}>
        <div dangerouslySetInnerHTML={{ __html: subquest[0].content }} />
        {/* <ActionButton text='Добавить фото документа' /> */}
      </div>
    </>
  );
}
