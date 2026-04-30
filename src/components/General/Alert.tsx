import cx from 'classnames';

type AlertType = 'error' | 'warn' | 'success';

interface AlertProps {
  type?: AlertType;
  message: string | React.ReactNode;
}

const getIconClassName = (type: AlertType): string => {
  if (type === 'success') {
    return 'fa-check-circle';
  }
  return 'fa-exclamation-circle';
};

const getAlertColor = (type: AlertType): string => {
  if (type === 'success') {
    return 'green';
  }
  if (type === 'warn') {
    return 'yellow';
  }
  return 'red';
};

export const Alert = ({ type = 'error', message }: AlertProps) => {
  const iconClassName = getIconClassName(type);
  const color = getAlertColor(type);
  const textStyle = { color: type === 'warn' ? '#8F5907' : 'inherit' };
  return (
    <div className={cx('pb4')}>
      <div
        className={cx(
          'ink bg-white white br3 flex sans-serif',
          `bg-washed-${color}`,
          color,
        )}
      >
        <span className={cx('br--left br3 w1', `bg-${color}`)} />
        <span
          className={cx('ph3 flex items-center justify-center f4')}
          style={textStyle}
        >
          <i className={cx('far', iconClassName)} />
        </span>
        <div className={cx('pr3 pv3 br3 w-100')} style={textStyle}>
          {message}
        </div>
      </div>
    </div>
  );
};
