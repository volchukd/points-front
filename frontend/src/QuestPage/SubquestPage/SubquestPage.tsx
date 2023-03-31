import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { Header } from '../../OnBoarding/Header/Header';
import { ErrorMessage } from '../ErrorMessage/ErrorMessage';

import classes from './SubquestPage.module.scss';
import { subquests } from '../../mockData/Quests';
import { ActionButton, ActionButtonSizes, ActionButtonVariants } from '../../common/ActionButton';

export function SubquestPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const currentSubquest = subquests.find((item) => item.id === id);
  return (
    <div className={classes.subquest__wrapper}>
      <Header text={currentSubquest?.description ?? 'Сабквест'} />
      <div className={classes.subquest}>
        {currentSubquest ? (
          <>
            <div
              className={classes.subquest__content}
              dangerouslySetInnerHTML={{ __html: currentSubquest?.content }}
            />
            <ActionButton
              text="Готов"
              variant={ActionButtonVariants.primary}
              size={ActionButtonSizes.block}
              onClick={() => navigate(-1)}
            />
          </>
        ) : (
          <ErrorMessage>Сабквест не найден 😕</ErrorMessage>
        )}
      </div>
    </div>
  );
}
