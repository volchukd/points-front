import Image from 'next/image';

import classes from './ActualCard.module.scss';

interface Props {
  imageUrl: string;
  text: string;
  action?: () => void;
}

export function ActualCard({ imageUrl, text, action }: Props) {
  return (
    <button type="button" className={classes.actualCard} onClick={action}>
      <div className={classes.actualCard__thumbnail}>
        <Image src={imageUrl} alt={text} fill />
      </div>
      <div className={classes.actualCard__description}>
        <span
          className={classes.actualCard__descriptionText}
          dangerouslySetInnerHTML={{ __html: text }}
        />
      </div>
    </button>
  );
}
