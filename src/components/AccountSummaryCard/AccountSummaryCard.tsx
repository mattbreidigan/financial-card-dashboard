import cx from 'classnames';
import { Kard } from '@missionlane/react-shared-ui-library';
import AccountBalanceContent, {
  AccountBalanceContentProps,
} from './AccountBalanceContent';
import AccountCardNavigationArrow from './AccountCardNavigationArrow';
import AccountSummaryCardHeader, {
  AccountSummaryCardHeaderProps,
} from './AccountSummaryCardHeader';
import isNil from 'utils/isNil';
import { KardBody } from '@missionlane/react-shared-ui-library';
import { SecurityDepositFooter } from './SecurityDepositFooter';
import AlertMessageWithLink from './AlertMessageWithLink';
import { RtfTreatment } from 'components/AccountInformation/types';

interface BaseAccountCardProps {
  availableCredit?: number | null;
  currentBalance?: number | null;
  cardName?: string | null;
  cardLast4?: string | null;
  securityDeposit?: number | null;
  disabled?: boolean;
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
  headerLevel?: AccountSummaryCardHeaderProps['headerLevel'];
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

export const AccountSummaryCard = ({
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
}: AccountCardProps) => {
  const canDisplayAccountBalance =
    !isNil(availableCredit) && !isNil(currentBalance);

  const isDisabled = !canDisplayAccountBalance || disabled;
  return (
    <Kard
      className={cx(
        'flex',
        onClick && !isDisabled && 'pointer',
        onClick && 'br3',
      )}
      onClick={!isDisabled ? onClick : undefined}
    >
      <div className="flex flex-column w-100">
        <KardBody>
          <AccountSummaryCardHeader
            cardName={cardName || 'Visa'}
            cardLast4={cardLast4}
            headerLevel={headerLevel}
          />
          {/**
           * asserting because typescript doesnt know this values are here if not the component isnt displayed
           */}
          {canDisplayAccountBalance ? (
            <AccountBalanceContent
              availableCredit={availableCredit!}
              currentBalance={currentBalance!}
              cardAction={cardAction}
              rtfTreatment={rtfTreatment}
            />
          ) : (
            <AlertMessageWithLink
              linkText="message us."
              message="We can't load your balance right now. Please try again later or"
              url="https://support.missionlane.com/hc/en-us/requests/new"
            />
          )}
        </KardBody>
        <SecurityDepositFooter
          securityDeposit={securityDeposit}
          hasLargeBottomLeftRadius={onClick && true}
        />
      </div>
      {onClick && <AccountCardNavigationArrow disabled={isDisabled} />}
    </Kard>
  );
};
