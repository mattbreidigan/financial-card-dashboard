import { Button, H2, H3 } from '@missionlane/compass-ui';
import { KardHeader, KardFooter } from '@missionlane/react-shared-ui-library';
import { TrackService } from 'services';
import { TrackingLinkProps } from 'components/General/TrackingLink';
import GenericFallbackKard from 'components/GenericFallbacks/GenericFallbackKard';

interface Props {
  paymentPlanUrl: string | undefined;
  trackingProperties: TrackingLinkProps['trackingProperties'];
}

const PaymentKardRecoveries = ({
  paymentPlanUrl,
  trackingProperties,
}: Props) => {
  if (!paymentPlanUrl) return <GenericFallbackKard />;

  return (
    <div className="flex flex-column">
      <KardHeader className="mb2">
        <div className="dn-ns">
          <H2>Your account is in Recoveries</H2>
        </div>
        <div className="dn db-m db-l">
          <H3>Your account is in Recoveries</H3>
        </div>
      </KardHeader>
      <p className="p2 ph5 black mv0 mb2-l mb2-ns pt0 pb0 pb0-l pb0-ns">
        We’ve charged off your account. Please set up a payment plan.
      </p>
      <KardFooter>
        <div className="flex">
          <Button
            size="small"
            text="Set up payment plan"
            onPress={() => {
              TrackService.click('Katabat SSO', trackingProperties);
              window.location.href = paymentPlanUrl;
            }}
          />
        </div>
      </KardFooter>
    </div>
  );
};

export default PaymentKardRecoveries;
