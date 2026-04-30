import { KardFooter } from '@missionlane/react-shared-ui-library';
import { Button, P3 } from '@missionlane/compass-ui';
import PaymentsOverviewLinkV2 from 'components/PaymentKardV2/PaymentsOverviewLinkV2';
import { TrackingLinkProps } from 'components/General/TrackingLink';
import PaymentKardAutopayLinkV2 from './PaymentKardAutopayLinkV2';
import ScheduledPaymentsModalLink from 'components/PaymentKard/PaymentKardHeader/ScheduledPaymentsModalLink';
import { useHistory } from 'react-router-dom';
import { TrackService } from 'services';

interface Props {
  trackingProperties: TrackingLinkProps['trackingProperties'];
  disableAutopayLink?: boolean;
  autopayOn?: boolean;
  isDebitEligible: boolean;
  isPastDue?: boolean | undefined;
}

export const PaymentKardFooter = ({
  trackingProperties,
  disableAutopayLink = true,
  autopayOn = true,
  isDebitEligible,
  isPastDue,
}: Props) => {
  const history = useHistory();

  const onPressPay = () => {
    const pathname = isDebitEligible
      ? 'payments/pay'
      : 'payments/pay/make-ach-payment';
    TrackService.click('Make Payment', trackingProperties);
    history.push({ pathname });
  };

  return (
    <KardFooter className="pt0">
      <div className="w-40">
        <Button onPress={onPressPay} text="Pay" />
      </div>
      <div
        className={`flex flex-row justify-between pt3 ${
          isPastDue ? 'pb5' : ''
        }`}
      >
        <PaymentsOverviewLinkV2 trackingProperties={trackingProperties} />
        {!disableAutopayLink && (
          <PaymentKardAutopayLinkV2
            trackingProperties={trackingProperties}
            autopayOn={autopayOn}
          />
        )}
      </div>
      {isPastDue && (
        <div className="pt2 pt5-m pt5-l bt b--ink-20 bw1">
          <P3 style={styles.label}>
            This is an attempt to collect on a debt and any information obtained
            will be used for that purpose.
          </P3>
        </div>
      )}
    </KardFooter>
  );
};

export default PaymentKardFooter;

const styles = {
  label: {
    margin: 0,
  },
};
