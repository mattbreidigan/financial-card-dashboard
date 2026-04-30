import {
  Hr,
  KardHeader,
  FallbackTextBox,
} from '@missionlane/react-shared-ui-library';

import { BugsnagErrorBoundary } from 'components/General/Bugsnag';
import { CONTACT_US_LINK } from 'utils/constants';
import { H4, H3, H2 } from '@missionlane/compass-ui';
import { formatCents } from '@missionlane/js-utils';

const FallbackUI = () => (
  <KardHeader className="pt4 pb2">
    <FallbackTextBox contactUsHref={CONTACT_US_LINK} />
    <Hr />
  </KardHeader>
);

const HeaderCopy = ({
  isPastDue,
  minimumDue,
  pastDueBalance,
}: PaymentKardHeaderProps) => {
  let paymentDue = `${formatCents(minimumDue)} Minimum`;
  let pastDueAmount = `You are ${formatCents(pastDueBalance)} Past Due`;

  if (!minimumDue || minimumDue === 0) {
    paymentDue = 'No minimum payment due';
  }

  return (
    <div>
      <div className=" dn-ns">
        <H2>{!isPastDue ? paymentDue : pastDueAmount}</H2>
      </div>
      <div className="dn db-m db-l">
        <H3>{!isPastDue ? paymentDue : pastDueAmount}</H3>
      </div>
    </div>
  );
};

interface PaymentKardHeaderProps {
  isPastDue: boolean | undefined;
  minimumDue: number | undefined;
  pastDueBalance: number | undefined;
}

const PaymentKardHeaderV2 = ({
  isPastDue,
  minimumDue,
  pastDueBalance,
}: PaymentKardHeaderProps) => {
  return (
    <BugsnagErrorBoundary FallbackComponent={FallbackUI}>
      <KardHeader id="payment-kard-header">
        <div className=" flex flex-column">
          <div className="pb2" data-testid="CurrentBill">
            <H4>Current bill</H4>
          </div>

          <div className="pb2">
            <HeaderCopy
              isPastDue={isPastDue}
              minimumDue={minimumDue}
              pastDueBalance={pastDueBalance}
            />
          </div>
        </div>
      </KardHeader>
    </BugsnagErrorBoundary>
  );
};

export default PaymentKardHeaderV2;
