import { Radio } from '@/components/UI.old/core/Radio';
import { Confirm } from '@/components/UI.old/composite/Confirm';
import { Counter } from '@/components/UI.old/core/Counter';
import { ValidationInput } from '@/components/UI.old/composite/ValidationInput';

import classes from './style.module.scss';

interface Props {
  getValue: (
    index: number,
    subValueName?: string,
  ) => string | number | boolean | null | undefined;
  setValue: (
    newValue: string | number | boolean | undefined,
    index: number,
    subValueName?: string,
  ) => void;
}

const INDEX = 0;

export function First({ getValue, setValue }: Props) {
  return (
    <>
      <h2 className={classes.fields__header}>C кем вы переезжаете?</h2>
      <div className={classes.fields}>
        <Radio
          key="1"
          id="1"
          name="withWhom"
          value="alone"
          checked={getValue(INDEX) === 'alone'}
          onChange={(val) => setValue(val, INDEX)}
          text="Я переезжаю один"
        />
        <Radio
          key="2"
          id="2"
          name="withWhom"
          value="notAlone"
          checked={getValue(INDEX) === 'notAlone'}
          onChange={(val) => setValue(val, INDEX)}
          text="Я переезжаю не один"
        >
          <div className={classes.fields__subquestions}>
            <Confirm
              id="spouse"
              name="spouse"
              text="Супруг(a)"
              confirmed={(getValue(INDEX, 'spouse') as boolean) ?? null}
              onChange={(val) => setValue(val, INDEX, 'spouse')}
            />
            <div className={classes.fields__counter}>
              <span>Дети</span>
              <Counter
                value={(getValue(INDEX, 'children') as number) || 0}
                onChange={(val) => setValue(val, INDEX, 'children')}
              />
            </div>
            <div className={classes.fields__counter}>
              <span>Родители</span>
              <Counter
                value={(getValue(INDEX, 'parents') as number) ?? 0}
                onChange={(val) => setValue(val, INDEX, 'parents')}
              />
            </div>
            <div className={classes.fields__counter}>
              <span>Друзья</span>
              <Counter
                value={(getValue(INDEX, 'friends') as number) ?? 0}
                onChange={(val) => setValue(val, INDEX, 'friends')}
              />
            </div>
          </div>
        </Radio>
        <Radio
          key="3"
          id="3"
          name="withWhom"
          value="withCompany"
          checked={getValue(INDEX) === 'withCompany'}
          onChange={(val) => setValue(val, INDEX)}
          text="Я переезжаю с компанией (владелец)"
        />
        <Radio
          key="4"
          id="4"
          name="withWhom"
          value="anotherCase"
          checked={getValue(INDEX) === 'anotherCase'}
          onChange={(val) => setValue(val, INDEX)}
          text="У меня другой случай"
        >
          <div className={classes.fields__input}>
            <ValidationInput
              name="caseDescription"
              placeholder=" опишите свой случай"
              value={(getValue(INDEX, 'caseDescription') as string) ?? ''}
              onChange={(val) => setValue(val, INDEX, 'caseDescription')}
              multiline
            />
          </div>
        </Radio>
      </div>
    </>
  );
}
