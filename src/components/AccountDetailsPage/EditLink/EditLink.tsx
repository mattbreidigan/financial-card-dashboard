import { Icon, Link } from '@missionlane/compass-ui';
import classNames from 'classnames';
import { Link as RouterLink, LinkProps } from 'react-router-dom';

type BaseLinkProps = Pick<LinkProps, 'to' | 'onClick'>;

export interface EditLinkProps extends BaseLinkProps {
  label?: string;
  disabled?: boolean;
}

const EditLink = ({ label, to, onClick, disabled }: EditLinkProps) => (
  <RouterLink
    className={classNames(
      'no-underline',
      label && 'flex justify-between items-baseline pv2',
      disabled && 'grey-lightest',
    )}
    aria-label={label || 'Edit'}
    to={disabled ? {} : to}
    onClick={disabled ? undefined : onClick}
  >
    <Link>
      {label ? `${label} ` : ''}
      <Icon name="edit" color="blue" />
    </Link>
  </RouterLink>
);

export default EditLink;
