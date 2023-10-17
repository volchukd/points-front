import cx from 'clsx';

import { Icon32Px } from '@/components/UI/atoms/Icon32Px';
import { Text } from '@/components/UI/atoms/Text/Text';

import classes from './Subquest.module.scss';

interface IProps {
  title: string;
  state: React.ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}

export function Subquest({
  title,
  state,
  onClick,
  className,
  disabled,
}: IProps) {
  return (
    <button
      className={cx(classes.subquest, className)}
      type="button"
      onClick={onClick}
      disabled={disabled}
    >
      <div className={classes.subquest__content}>
        {state}

        <Text as="h2" variant="large">
          {title}
        </Text>
      </div>

      <Icon32Px name="arrowForward" color="blue" />
    </button>
  );
}
