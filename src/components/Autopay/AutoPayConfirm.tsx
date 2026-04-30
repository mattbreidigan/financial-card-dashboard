import { useEffect, useState } from 'react';
import { ErrorPanel } from '@missionlane/react-shared-ui-library';
import { TrackService } from 'services';
import PreviousLink from '../General/PreviousLink';
import AutoPayPaymentDisplay from './AutoPayPaymentDisplay';
import EFTA from '../EFTA/Autopay/v3';
import FlowHeader from '../General/FlowHeader';
import { FetchResult, gql, useQuery } from '@apollo/client';
import { PaymentType } from 'graphql/globalTypes';
import Bugsnag from '@bugsnag/js';
import GenericFallbackFull from 'components/GenericFallbacks/GenericFallbackFull';
import { GetCustomerNameQuery } from './types/GetCustomerNameQuery';
import FlowPageTitle from 'components/General/FlowPageTitle';
import { CreateAutopay } from './AddAutoPay/types/CreateAutopay';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { EditPaymentLink } from '../Payments/EditPaymentLink';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';
import { PaymentConfirmationButtons } from 'components/MakePayment/PaymentConfirmationButtons';
import LoadingSpinner from 'components/General/LoadingSpinner';

export const GET_CUSTOMER_NAME_QUERY = gql`
  query GetCustomerNameQuery {
    customer {
      id
      contactInfo {
        firstName
        lastName
      }
    }
  }
`;

export type AutoPayFormValues = {
  authorizationText: string;
  fundingAccountId: Orchestrator.Long;
  paymentType: PaymentType;
  amount: number;
  dayOfMonth: number;
  id: string | undefined;
};

interface Props {
  data: any; // from FlowManager
  previousStep: (data: any) => void; // from FlowManager
  nextStep: (data: any) => void; // from FlowManager
  /**
   * @deprecated this will be deprecated in multicard experience
   */
  header: string;
  onConfirm: (values: AutoPayFormValues) => Promise<FetchResult<CreateAutopay>>;
}

const AutoPayConfirm = ({
  data: flowManagerData,
  previousStep,
  nextStep,
  header,
  onConfirm,
}: Props) => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  const { showMulticardExperience } = useFlags();
  const { data, loading } = useQuery<GetCustomerNameQuery>(
    GET_CUSTOMER_NAME_QUERY,
  );
  const [errors, setErrors] = useState<string[]>([]);
  const [eftaAgreed, setEftaAgreed] = useState<boolean>(false);
  const [disabled, setDisabled] = useState<boolean>(false);

  const { customer } = data || {};
  const { contactInfo } = customer || {};

  const { id, amount, paymentType, dayOfMonth, fundingAccount } =
    flowManagerData;

  useEffect(() => {
    if (customerAndAccountIds.customerId) {
      TrackService.page('Auto Pay Review', customerAndAccountIds);
    }
  }, [customerAndAccountIds.customerId]);

  useEffect(() => {
    if (!loading && !contactInfo) {
      Bugsnag.notify({
        name: 'Custom Error',
        message:
          '[AutoPayConfirm]: Customer contact information not found, cannot generate EFTA agreement',
      });
    }
  }, [loading, contactInfo]);

  if (loading || disabled) {
    return <LoadingSpinner />;
  }

  if (!contactInfo) {
    // Customer contact information not found, cannot generate EFTA agreement
    // logged to Bugsnag in useEffect above
    return <GenericFallbackFull />;
  }

  function handleSubmit() {
    setErrors([]);
    setDisabled(true);
    if (!eftaAgreed) {
      setErrors(['Check the box to accept the Auto Pay Authorization terms.']);
      setDisabled(false);
      return;
    }

    const eftaHtml = document.getElementsByClassName('efta')[0];
    const input = eftaHtml.getElementsByTagName('input')[0];
    input.setAttribute('checked', 'checked');
    const eftaXhtmlDoc = createXhtmlDocFromHtmlString(eftaHtml.innerHTML);

    onConfirm({
      authorizationText: eftaXhtmlDoc,
      fundingAccountId: fundingAccount.id,
      paymentType,
      amount,
      dayOfMonth,
      id,
    })
      .then(({ data: autopayData }) => {
        nextStep({
          ...autopayData?.[
            flowManagerData.id ? 'updateAutopay' : 'createAutopay'
          ],
        });
      })
      .catch((autopayError) => {
        setErrors([autopayError.message]);
      });
  }

  const handleEdit = () => previousStep(flowManagerData);

  const customerFullName = getCustomerFullName(contactInfo);

  return (
    <div>
      {!showMulticardExperience && (
        <FlowHeader
          className="pb3 mb4"
          header={header}
          linkComponent={
            <PreviousLink linkOnClick={handleEdit} text="Edit your payment" />
          }
        />
      )}
      <div className="pb6 ph0-l">
        <div className="w-50-l center">
          <FlowPageTitle>Review and agree to the terms</FlowPageTitle>
          <AutoPayPaymentDisplay
            amount={amount}
            paymentType={paymentType}
            dayOfMonth={dayOfMonth}
            fundingAccount={fundingAccount}
            paymentDateLabel="First payment"
          />
          <div className="mb4 nt2 ml4">
            <EditPaymentLink
              onClick={handleEdit}
              text="Edit your autopay plan"
            />
          </div>
          <div className="blue-1 mb4">
            <EFTA
              fundingAccountLast4={fundingAccount.numberLast4}
              amount={amount}
              paymentType={paymentType}
              dayOfMonth={dayOfMonth}
              onChange={setEftaAgreed}
              disabled={disabled}
              customerFullName={customerFullName}
              customerId={customer?.id}
            />
          </div>
          {errors && <ErrorPanel className="mb4" errors={errors} />}
          <PaymentConfirmationButtons
            onSubmit={handleSubmit}
            disabled={disabled}
            text="Save Autopay"
          />
        </div>
      </div>
    </div>
  );
};

export default AutoPayConfirm;

function createXhtmlDocFromHtmlString(htmlString: string) {
  const document = new DOMParser().parseFromString(htmlString, 'text/html');
  const xhtmlString = new XMLSerializer().serializeToString(document);

  return `<!DOCTYPE html>${xhtmlString}`;
}

interface GetCustomerFullNameArgs {
  firstName: string;
  lastName: string;
}
function getCustomerFullName({
  firstName,
  lastName,
}: GetCustomerFullNameArgs): string {
  return `${firstName} ${lastName}`;
}
