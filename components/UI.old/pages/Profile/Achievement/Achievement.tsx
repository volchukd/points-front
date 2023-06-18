import Image from 'next/image';

import classes from './Achievement.module.scss';

interface Props {
  imageUrl: string,
  description: string
}
export function Achievement({
  imageUrl, description,
}: Props) {
  return (
    <div className={classes.achievement}>
      <Image src={imageUrl} alt="достижение" width={127} height={148} />
      <div className={classes.achievement__description}>{description}</div>
    </div>
  );
}
