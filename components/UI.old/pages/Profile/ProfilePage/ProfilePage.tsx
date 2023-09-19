'use client';

import { useRouter } from 'next/navigation';

import { achievementData } from '@/common/mockData.old/Profile/Achievement';
import { documentData } from '@/common/mockData.old/Profile/Documents';
import {
  ActionButton,
  ActionButtonVariants,
  ActionButtonSizes,
} from '@/components/UI.old/core/ActionButton';
import { Slider } from '@/components/UI.old/core/Slider';

import { Achievement } from '../Achievement/Achievement';
import { Document } from '../Documents/Documents';
import { ProfileHeader } from '../ProfileHeader/ProfileHeader';

import classes from './ProfilePage.module.scss';

export function ProfilePage() {
  const router = useRouter();
  const documents = documentData.map((item) => (
    <Document
      key={item.id}
      name={item.name}
      imageUrl={item.imageUrl}
      information={item.information}
    />
  ));
  const achievement = achievementData.map((item) => (
    <Achievement
      key={item.id}
      imageUrl={item.imageUrl}
      description={item.description}
    />
  ));

  return (
    <div className={classes.profile}>
      <div className={classes.profile__header}>
        <ProfileHeader name="Vasilii" />
      </div>
      <div className={classes.profile__content}>
        <div className={classes.profile__slider}>
          <h2 className={classes.profile__subheader}>
            <button
              type="button"
              className={classes.profile__link}
              onClick={() => router.push('/profile/docs')}
            >
              {'Документы >'}
            </button>
          </h2>
          <Slider elements={documents} />
        </div>
        <div className={classes.profile__slider}>
          <h2 className={classes.profile__subheader}>
            <button
              type="button"
              className={classes.profile__link}
              onClick={() => router.push('/profile/achievements')}
            >
              {'Достижения >'}
            </button>
          </h2>
          <Slider elements={achievement} />
        </div>
        <div className={classes.profile__btn}>
          <ActionButton
            text="Добавить документ"
            variant={ActionButtonVariants.white}
            size={ActionButtonSizes.block}
            onClick={() => router.push('/profile/docs')}
          />
        </div>
      </div>
    </div>
  );
}
