import PropTypes from 'prop-types';
import {
  Kard,
  KardHeader,
  KardBody,
  ReloadIcon,
} from '@missionlane/react-shared-ui-library';
import NextLink from 'components/General/NextLink';
import KardHeading from 'components/Kard/KardHeading';
import KardCopy from 'components/Kard/KardCopy';
import AutoPayIcon from './AutoPayIcon.png';
import { gql } from '@apollo/client';
import Loading from 'components/General/Loading';
import AUTOPAY_FIELDS from 'queries/AutopayFieldsFragment';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';

export const ONBOARDING_AUTOPAY_QUERY = gql`
  query OnboardingAutoPayQuery($accountId: String!) {
    account(accountId: $accountId) {
      id
      statuses {
        isPaymentPlanEligible
      }
      autopay {
        ...AutopayFields
      }
    }
  }
  ${AUTOPAY_FIELDS}
`;

export const SetUpAutoPayKard = ({ className, trackingProperties }) => (
  <Kard id="set-up-auto-pay-kard" className={className}>
    <KardHeader className="bg-mint-green-20 tc pv3">
      <img src={AutoPayIcon} alt="autopay" />
    </KardHeader>
    <KardBody>
      <KardHeading>Set up autopay while you wait</KardHeading>
      <KardCopy>
        <p className="mb4">
          Auto pay offers an easy and convenient way to ensure your monthly
          payments are made on time.
        </p>
        <NextLink
          to="../payments/add-auto-pay"
          trackingName="Setup Autopay"
          trackingProperties={trackingProperties}
        >
          Set up Autopay
        </NextLink>
      </KardCopy>
    </KardBody>
  </Kard>
);

export const ManageAutoPayKard = ({ className, trackingProperties }) => (
  <Kard className={className}>
    <KardBody>
      <KardHeading>
        <ReloadIcon
          role="img"
          aria-label="recurring"
          className="mr1"
          color="green"
        />
        Auto pay is set up
      </KardHeading>
      <KardCopy>
        <p className="mb4">Making on-time payments just got easier.</p>
        <NextLink
          to="../payments/manage-auto-pay"
          trackingName="Manage auto pay"
          trackingProperties={trackingProperties}
        >
          Manage Autopay
        </NextLink>
      </KardCopy>
    </KardBody>
  </Kard>
);

const OnboardingAutoPayKard = ({ className }) => {
  const { data, loading } = useAccountIdQuery(ONBOARDING_AUTOPAY_QUERY);
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();

  if (loading) {
    return <Loading />;
  }

  if (data?.account?.statuses?.isPaymentPlanEligible) {
    return null;
  }

  return data?.account?.autopay.length ? (
    <ManageAutoPayKard
      className={className}
      trackingProperties={customerAndAccountIds}
    />
  ) : (
    <SetUpAutoPayKard
      className={className}
      trackingProperties={customerAndAccountIds}
    />
  );
};

OnboardingAutoPayKard.defaultProps = {
  className: '',
};

OnboardingAutoPayKard.propTypes = {
  className: PropTypes.node,
};

export default OnboardingAutoPayKard;
