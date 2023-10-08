import { Icon32Px } from '@/components/UI/atoms/Icon32Px';
import { Text } from '@/components/UI/atoms/Text/Text';

import classes from './Subquest.module.scss';

interface IProps {
  title: string;
  state: React.ReactNode;
  onClick?: () => void;
}

export function Subquest({ title, state, onClick }: IProps) {
  return (
    <button className={classes.subquest} type="button" onClick={onClick}>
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
