import { H2, H3, Notification, P2 } from '@missionlane/compass-ui';
import { formatCents } from '@missionlane/js-utils';
import { RtfTreatment } from 'components/AccountInformation/types';
import AnimatedCurrency from 'components/AnimatedCurrency';
import NextLink from 'components/General/NextLink';
import { TrackingLinkProps } from 'components/General/TrackingLink';

type CardAction = {
  /** content displayed as children of Link component */
  label: string | React.ReactNode;
  /** function that will be called when the link is clicked */
  linkTo: string;
  /** metadata to be used for segment tracking in the link */
  tracking: Pick<TrackingLinkProps, 'trackingName' | 'trackingProperties'>;
};
export interface AccountBalanceContentProps {
  currentBalance: number;
  availableCredit: number;
  /**
   * Represents a link and the display label for that link.
   * It is displayed in the bottom right of the content section as a NextLink component.
   */
  cardAction?: CardAction;
  rtfTreatment?: RtfTreatment;
}

const AccountBalanceContent = ({
  currentBalance,
  availableCredit,
  cardAction,
  rtfTreatment,
}: AccountBalanceContentProps) => (
  <>
    <div className="flex items-end justify-between w-100 pb4">
      <div className="flex flex-column">
        <H2>{formatCents(currentBalance)}</H2>
        <P2 style={styles.label}>Current balance</P2>
      </div>
      <div className="flex flex-column tr">
        <H3>
          <AnimatedCurrency targetValue={availableCredit} />
        </H3>
        <P2 style={styles.label}>Available credit</P2>
      </div>
    </div>
    {rtfTreatment === 'INSTANT' && (
      <div className="mb3">
        <Notification variant="inline" level="info">
          Your current balance will update after your payment processes.
        </Notification>
      </div>
    )}
    <div className="flex justify-end">
      {cardAction && (
        <NextLink
          trackingName={cardAction.tracking.trackingName}
          trackingProperties={cardAction.tracking.trackingProperties}
          to={cardAction.linkTo}
        >
          {cardAction.label}
        </NextLink>
      )}
    </div>
  </>
);

export default AccountBalanceContent;

const styles = {
  label: {
    margin: 0,
  },
};
