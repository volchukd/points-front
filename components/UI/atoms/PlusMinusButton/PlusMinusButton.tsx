import { PlusMinus } from '../Button/PlusMinus/PlusMinus';

import classes from './PlusMinusButton.module.scss';

export function PlusMinusButton() {
  return (
    <div className={classes.button}>
      <PlusMinus variant="minus" />
      <input
        type="number"
        className={classes.button__input}
        placeholder="0"
        disabled
      />
      <PlusMinus variant="plus" />
    </div>
  );
}
