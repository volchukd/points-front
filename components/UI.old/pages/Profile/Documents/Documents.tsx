import Image from 'next/image';

import classes from './Documents.module.scss';

interface Props {
  name: string,
  imageUrl: string,
  information?: string,
  action?: () => void,
}

export function Document({
  name, imageUrl, information, action,
} : Props) {
  return (
    <button type="button" className={classes.document} onClick={action}>
      <div>
        <Image src={imageUrl} alt={name} width={50} height={50} />
        <div className={classes.document__information}>{information}</div>
      </div>
      <div className={classes.document__name}>{name}</div>
    </button>
  );
}
