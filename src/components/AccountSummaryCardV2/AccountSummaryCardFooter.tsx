import TrackingLink, {
  TrackingLinkProps,
} from 'components/General/TrackingLink';

type CardAction = {
  /** content displayed as children of Link component */
  label: string | React.ReactNode;
  /** function that will be called when the link is clicked */
  linkTo: string;
  /** metadata to be used for segment tracking in the link */
  tracking: Pick<TrackingLinkProps, 'trackingName' | 'trackingProperties'>;
};

export interface AccountSummaryCardFooterProps {
  cardAction?: CardAction;
}

const AccountSummaryCardFooter = ({
  cardAction,
}: AccountSummaryCardFooterProps) => {
  return (
    <div className="w-100 mt3 flex justify-end">
      {cardAction && (
        <TrackingLink
          to={cardAction?.linkTo}
          trackingName={cardAction?.tracking.trackingName}
          trackingProperties={cardAction?.tracking.trackingProperties}
        >
          Account Details
        </TrackingLink>
      )}
    </div>
  );
};

export default AccountSummaryCardFooter;
