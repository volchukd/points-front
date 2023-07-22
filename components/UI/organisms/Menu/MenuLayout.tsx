import classes from './MenuLayout.module.scss';

interface IProps {
  children: React.ReactNode[];
}

export function MenuLayout({ children }: IProps) {
  return (
    <nav className={classes.menuLayout}>
      <ul className={classes.menuLayout__list}>
        {children.map((child) => (
          <li>{child}</li>
        ))}
      </ul>
    </nav>
  );
}
