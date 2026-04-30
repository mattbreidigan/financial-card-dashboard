import cx from 'classnames';
import { Kard } from '@missionlane/react-shared-ui-library';
import { AccountBalanceContentProps } from '../AccountSummaryCard/AccountBalanceContent';
import AccountCardNavigationArrow from '../AccountSummaryCard/AccountCardNavigationArrow';
import AccountSummaryCardHeaderV2, {
  AccountSummaryCardHeaderV2Props,
} from './AccountSummaryCardHeaderV2';
import AccountBalanceContentV2 from './AccountBalanceContentV2';
import isNil from 'utils/isNil';
import { KardBody } from '@missionlane/react-shared-ui-library';
import { SecurityDepositFooter } from '../AccountSummaryCard/SecurityDepositFooter';
import AlertMessageWithLink from '../AccountSummaryCard/AlertMessageWithLink';
import { RtfTreatment } from 'components/AccountInformation/types';
import AccountSummaryCardFooter from './AccountSummaryCardFooter';

interface BaseAccountCardProps {
  availableCredit?: number | null;
  currentBalance?: number | null;
  cardName?: string | null;
  cardLast4?: string | null;
  securityDeposit?: number | null;
  disabled?: boolean;
  isPastDue?: boolean | false;
  /**
   * Represents that function that will be called when the card is clicked.
   * If onClick has a value the entire card is clickable and no cardAction is allowed.
   * This prop is unavailable is cardAction has a value.
   * @type () => void
   */
  onClick?: () => void;
  /**
   * Represents a function and the display label for that function.
   * It is displayed in the bottom right of the card as a Link component.
   * Only the link is clickable with this option and not the entire card.
   * This prop is unavailable if the `onClick` prop has a value.
   */
  cardAction?: AccountBalanceContentProps['cardAction'];
  headerLevel?: AccountSummaryCardHeaderV2Props['headerLevel'];
  rtfTreatment?: RtfTreatment;
}

/**
 * Interface that is used when the component has a value for onClick prop.
 * This prevent cardAction from also having a value.
 */
interface ClickableAccountCard extends BaseAccountCardProps {
  cardAction?: never;
  disabled?: boolean;
  onClick: () => void;
}

/**
 * Interface that is used when the component does not have an `onClick` function.
 * This prevents `disabled` from being defined as it has no affect on an unclickable card,
 * and allows a `cardAction` to be defined
 */
interface UnclickableAccountCardProps extends BaseAccountCardProps {
  onClick?: never;
  disabled?: never;
}

type AccountCardProps = ClickableAccountCard | UnclickableAccountCardProps;

export const AccountSummaryCardV2 = ({
  availableCredit,
  cardAction,
  cardLast4,
  cardName,
  currentBalance,
  disabled,
  onClick,
  securityDeposit,
  headerLevel,
  rtfTreatment,
  isPastDue,
}: AccountCardProps) => {
  const canDisplayAccountBalance =
    !isNil(availableCredit) && !isNil(currentBalance);

  const isDisabled = !canDisplayAccountBalance || disabled;
  return (
    <Kard
      className={cx('flex', onClick && !isDisabled && 'pointer')}
      onClick={!isDisabled ? onClick : undefined}
    >
      <div className="flex flex-column w-100">
        <KardBody>
          <AccountSummaryCardHeaderV2
            cardName={cardName || 'Visa'}
            cardLast4={cardLast4}
            headerLevel={headerLevel}
          />
          {/**
           * asserting because typescript doesnt know this values are here if not the component isnt displayed
           */}
          {canDisplayAccountBalance ? (
            <AccountBalanceContentV2
              availableCredit={availableCredit!}
              currentBalance={currentBalance!}
              rtfTreatment={rtfTreatment}
              isPastDue={isPastDue}
            />
          ) : (
            <AlertMessageWithLink
              linkText="message us."
              message="We can't load your balance right now. Please try again later or"
              url="https://support.missionlane.com/hc/en-us/requests/new"
            />
          )}
          <AccountSummaryCardFooter cardAction={cardAction} />
        </KardBody>
        <SecurityDepositFooter securityDeposit={securityDeposit} />
      </div>
      {onClick && <AccountCardNavigationArrow disabled={isDisabled} />}
    </Kard>
  );
};
