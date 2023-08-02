import cx from 'clsx';

import classes from './FieldBackground.module.scss';

interface IProps {
  field: React.ReactNode;
  details?: React.ReactNode[];
  variant?: 'field' | 'subfield';
}

export function FieldBackground({ field, details, variant = 'field' }: IProps) {
  return (
    <div className={cx(classes.fieldBackground, classes[variant])}>
      <label className={classes.fieldBackground__main}>{field}</label>
      {details && (
        <div className={classes.fieldBackground__details}>{details}</div>
      )}
    </div>
  );
}
