import classes from './InputCheckbox.module.scss';

export function InputChecbox() {
  return (
    <div className={classes.checkbox}>
      <input type="checkbox" id="myCheckbox" />
    </div>
  );
}
