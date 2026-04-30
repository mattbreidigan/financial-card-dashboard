import { ReloadIcon } from '@missionlane/react-shared-ui-library';
import { formatDate, formatCents } from '@missionlane/js-utils';
import { LoadingPage } from '../../General/Loading';
import PreviousLink from '../../General/PreviousLink';
import { getOrdinalFromDayOfMonth } from '../../../utils/getOrdinalDate';
import FlowHeader from '../../General/FlowHeader';
import { gql } from '@apollo/client';
import { IssuanceState, IssuanceType, PaymentType } from 'graphql/globalTypes';
import {
  ManageAutoPayQuery,
  ManageAutoPayQueryVariables,
} from './types/ManageAutoPayQuery';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import { Redirect, useHistory } from 'react-router-dom';
import FlowPageTitle from 'components/General/FlowPageTitle';
import PageWrapper from 'components/App/PageWrapper';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { formatCardLast4 } from 'utils/formatters';
import { PaymentsBreadcrumbs } from 'components/Payments/PaymentsBreadcrumbs';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';
import { Button, Spacer } from '@missionlane/compass-ui';
import { TrackService } from 'services';

export const MANAGE_AUTO_PAY_QUERY = gql`
  query ManageAutoPayQuery($accountId: String!) {
    account(accountId: $accountId) {
      id
      cardDetails {
        last4
        issuanceType
        issuanceState
        last4
      }
      autopay {
        id
        amount
        paymentType
        dayOfMonth
        eftaUrl
        nextPaymentDate
        fundingAccount {
          id
          bankName
          numberLast4
        }
      }
    }
  }
`;

interface ListItemProps {
  label: string;
  children: React.ReactNode;
}

const ListItem = ({ label, children }: ListItemProps) => (
  <>
    <div className="ink fw7" key={1}>
      {label}
    </div>
    <div className="light-ink mb3" key={2}>
      {children}
    </div>
  </>
);

const getPaymentAmountLabel = (paymentType: PaymentType, amount: number) => {
  if (paymentType === PaymentType.MONTHLY_MINIMUM) {
    return 'Minimum payment';
  }
  if (paymentType === PaymentType.MONTHLY_STATEMENT_BALANCE) {
    return 'Statement balance';
  }
  return formatCents(amount);
};

const ManageAutoPay = () => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  const { showMulticardExperience } = useFlags();
  const { data, loading } = useAccountIdQuery<
    ManageAutoPayQuery,
    ManageAutoPayQueryVariables
  >(MANAGE_AUTO_PAY_QUERY);
  const history = useHistory();

  if (loading) {
    return <LoadingPage />;
  }

  const { autopay: autopays = [], cardDetails } = data?.account || {};

  const autopay = autopays[0];

  if (!autopay) {
    return <Redirect to="add-auto-pay" />;
  }

  const shouldDisplayNextAutoPayDate = !(
    cardDetails?.issuanceType === IssuanceType.NEW &&
    cardDetails?.issuanceState === IssuanceState.PRE_MAILED
  );

  const pageTitle = showMulticardExperience
    ? {
        primaryText: 'Manage autopay',
        secondaryText: formatCardLast4(cardDetails?.last4),
      }
    : undefined;

  return (
    <PageWrapper pageTitle={pageTitle}>
      <div className="sans-serif lh-copy">
        {!showMulticardExperience && (
          <FlowHeader
            className="pb3 mb4"
            header="Manage auto pay"
            linkComponent={
              <PreviousLink to="../payments" text="Back to payments" />
            }
          />
        )}
        <PaymentsBreadcrumbs items={[{ text: 'Manage autopay' }]} />
        <div className="pb6 ph0-l">
          <div className="w-30-l center">
            <FlowPageTitle>
              <ReloadIcon className="mr1" /> Your auto pay plan
            </FlowPageTitle>
            <div className="mv4">
              <ListItem label="Status">
                <span className="green fw7">Active</span>{' '}
              </ListItem>
              <ListItem label="Amount">
                {getPaymentAmountLabel(autopay.paymentType, autopay.amount)}
              </ListItem>
              <ListItem label="Recurring">
                {getOrdinalFromDayOfMonth(autopay.dayOfMonth)} of each month
              </ListItem>
              <ListItem label="From">
                {autopay.fundingAccount.bankName} (••••
                {autopay.fundingAccount.numberLast4})
              </ListItem>
              {shouldDisplayNextAutoPayDate && (
                <ListItem label="Next Payment">
                  {getPaymentAmountLabel(autopay.paymentType, autopay.amount)}{' '}
                  on {formatDate(autopay.nextPaymentDate)}
                </ListItem>
              )}
            </div>
            <div className="flex">
              <Button
                text="Modify"
                onPress={() => {
                  TrackService.click('Modify Auto Pay', customerAndAccountIds);
                  history.push('modify-auto-pay');
                }}
              ></Button>
              <Spacer size="s" direction="horizontal" />
              <Button
                text="Cancel Autopay"
                variant="text"
                onPress={() => {
                  TrackService.click('Cancel Auto Pay', customerAndAccountIds);
                  history.push('cancel-auto-pay');
                }}
              ></Button>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default ManageAutoPay;
