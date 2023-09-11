import { Button } from '../Button';
import { Text } from '../Text';

import classes from './CardVNG.module.scss';

interface IProps {
  title: string;
  description: string;
  cost: number;
  col: string;
  requirements: string;
  details: string;
  onClick?: () => void;
}

export function CardVNG({
  title,
  description,
  cost,
  col,
  requirements,
  details,
  onClick,
}: IProps) {
  return (
    <div className={classes.card}>
      <Text variant="h3">{title}</Text>
      <Text variant="large">{description}</Text>
      <div className={classes.card__wrapper}>
        <div className={classes.card__information}>
          <Text variant="h4">{`От ${cost} $`}</Text>
        </div>
        <div className={classes.card__information}>
          <Text variant="h4">{col}</Text>
        </div>
      </div>
      <div className={classes.card__requirements}>
        <Text variant="h4">{requirements}</Text>
      </div>
      <Button text={details} variant="primary" onClick={onClick} />
    </div>
  );
}
