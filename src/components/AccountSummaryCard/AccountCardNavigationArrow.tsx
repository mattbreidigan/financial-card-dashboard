import { Icon } from '@missionlane/compass-ui';

interface AccountCardNavigationArrowProps {
  disabled: boolean | undefined;
}

const AccountCardNavigationArrow = ({
  disabled,
}: AccountCardNavigationArrowProps) => (
  <div
    className={`w2 br3 br--right flex items-center justify-center bg-pine ${
      disabled ? 'o-50' : ''
    }`}
  >
    <Icon name="forward" color={disabled ? 'greyLight' : 'white'} />
  </div>
);

export default AccountCardNavigationArrow;
