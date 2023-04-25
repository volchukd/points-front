import React from 'react';
// import { useNavigate } from 'react-router-dom';
import { Slider } from '../../common/Slider';
import { ActualCard } from '../../common/ActualCard';
import classes from './Actual.module.scss';

interface ActualData {
  id: string;
  imageUrl: string;
  title: string;
}

interface ActualProps {
  data: ActualData[];
}

export function Actual({ data }: ActualProps) {
  // const navigate = useNavigate();
  const cards = data.map((item) => (
    <ActualCard
      imageUrl={item.imageUrl}
      text={item.title}
      key={item.id}
    // action={() => navigate(`/media-article/${item.id}`)}
    />
  ));

  return (
    <div>
      <h2 className={classes.actual__header}>Актуальное</h2>
      <Slider elements={cards} />
    </div>
  );
}
