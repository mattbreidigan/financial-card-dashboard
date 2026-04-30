import { useState } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from '@missionlane/react-shared-ui-library';
import './ButterBar.css';

export interface ButterBarState {
  message: string;
  variant: string;
  duration?: number;
}

const getIcon = (variant: string) => {
  // default to `info`
  let icon;

  switch (variant) {
    case 'success':
      icon = 'check-circle';
      break;
    case 'info':
      icon = 'info-circle';
      break;
    case 'warning':
      icon = 'exclamation-triangle orange';
      break;
    case 'error':
      icon = 'ban';
      break;
    default:
      icon = 'info-circle';
      break;
  }

  return icon;
};

const getColorClasses = (variant: string) => {
  let classes = '';

  switch (variant) {
    case 'info':
      classes = 'bg-washed-blue indigo';
      break;
    case 'success':
      classes = 'bg-washed-green green';
      break;
    case 'error':
      classes = 'bg-washed-red red';
      break;
    case 'warning':
      classes = 'bg-washed-yellow black';
      break;
    default:
      classes = 'bg-washed-blue indigo';
      break;
  }

  return classes;
};

interface Props {
  variant?: string;
  message?: string;
  duration?: number;
}

const ButterBar = ({
  variant = 'info',
  message = '',
  duration = 5000,
}: Props) => {
  const [isVisible, setIsVisible] = useState(true);

  const renderBarPortal = () => {
    const barTop = isVisible && message ? 'animate-top-in' : 'animate-top-out';

    return (
      <div
        className={`transition-top absolute ${barTop} top-0 left-0 w-100 tc shadow-2 pv2 sans-serif fw7 ${getColorClasses(
          variant,
        )}`}
      >
        <Icon
          className={`fas fa-${getIcon(variant)} mr2`}
          role="img"
          aria-label="hide"
        />
        {message}
      </div>
    );
  };

  setTimeout(() => setIsVisible(false), duration);

  return createPortal(renderBarPortal(), document.body);
};

export default ButterBar;
