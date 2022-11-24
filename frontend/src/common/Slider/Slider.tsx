import React, { useRef } from 'react';

import classes from './Slider.module.scss';

interface SliderProps {
  elements: React.ReactNode[];
}

export function Slider({ elements }: SliderProps) {
  const sliderContent: React.MutableRefObject<HTMLDivElement | null> = useRef(null);
  const slider: React.MutableRefObject<HTMLDivElement | null> = useRef(null);
  const position: React.MutableRefObject<{
    startPos: number;
    distance: number;
    offset: number;
    startTime: number;
    interval: NodeJS.Timer | null;
  }> = useRef({
    startPos: -1, distance: 0, offset: 0, startTime: 0, interval: null,
  });

  const changeOffset = (value: number) => {
    if (value > 0) {
      value = 0;
    }
    if (sliderContent.current !== null && slider.current !== null) {
      const maxDistance = -sliderContent.current.offsetWidth + slider.current.offsetWidth;
      if (value < maxDistance) {
        value = maxDistance;
      }
    }
    return value;
  };

  const moveSlider = (distance: number) => {
    const targetDistanse = distance + position.current.offset;
    const changeParametrs = (interval: NodeJS.Timer) => {
      if (sliderContent.current) {
        position.current.offset = changeOffset(position.current.offset + distance / 30);
        sliderContent.current.setAttribute('style', `transform: translateX(${position.current.offset}px)`);
      }
      const rangeStart = position.current.offset >= targetDistanse - 1;
      const rangeEnd = position.current.offset <= targetDistanse + 1;
      if (rangeStart && rangeEnd) {
        clearInterval(interval);
      }
    };
    const interval: NodeJS.Timer = setInterval(() => {
      requestAnimationFrame(() => changeParametrs(interval));
    }, 15);
    position.current.interval = interval;
  };

  const touchStart = (e: React.TouchEvent) => {
    position.current.startTime = Date.now();
    position.current.startPos = e.touches[0].clientX;
    if (position.current.interval !== null) {
      clearInterval(position.current.interval);
    }
  };

  const touchMove = (e: React.TouchEvent) => {
    if (position.current.startPos !== -1 && sliderContent.current !== null) {
      const endPosition = e.touches[0].clientX;
      position.current.distance = endPosition - position.current.startPos;
      const newPos = position.current.offset + position.current.distance;
      sliderContent.current.setAttribute('style', `transform: translateX(${changeOffset(newPos)}px)`);
    }
  };

  const touchEnd = () => {
    const speed = position.current.distance / (Date.now() - position.current.startTime);
    const inertDistanse = Math.round(speed * 200);
    position.current.startPos = -1;
    position.current.offset = changeOffset(position.current.offset + position.current.distance);
    moveSlider(inertDistanse);
  };

  return (
    <div
      className={classes.slider}
      onTouchStart={touchStart}
      onTouchMove={touchMove}
      onTouchEnd={touchEnd}
      ref={slider}
    >
      <div className={classes.slider__track} ref={sliderContent}>
        {elements}
      </div>
    </div>
  );
}
