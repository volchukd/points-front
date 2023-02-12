import React from 'react';

import classes from './Slider.module.scss';

interface SliderProps {
  elements: React.ReactNode[];
}

export function Slider({ elements }: SliderProps) {
  return (
    <div className={classes.slider}>
      <div className={classes.slider__container}>
        {elements}
      </div>
    </div>
  );
}
