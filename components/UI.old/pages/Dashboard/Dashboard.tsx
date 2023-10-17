'use client';

import { useRouter } from 'next/navigation';

import React from 'react';

import { Button } from '@/components/UI/atoms/Button';

import classes from './Dashboard.module.scss';

export function Dashboard() {
  const router = useRouter();
  return (
    <div className={classes.dashboard}>
      <Button
        text="OnBoarding"
        onClick={() => router.push('/main/onboarding')}
      />
    </div>
  );
}
