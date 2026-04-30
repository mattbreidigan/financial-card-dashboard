import {
  Masonry,
  MasonryColumn,
  MasonryPanel,
  Kard,
  KardBody,
  KardHeader,
} from '@missionlane/react-shared-ui-library';

import ScheduledPayments from 'components/ScheduledPayments';
import BankCardDetails from 'components/BankCardDetails';

import PaymentAmount from '../PaymentAmount';
import PaymentSectionHeading from '../PaymentSectionHeading';
import { PaymentType } from 'graphql/globalTypes';
import {
  MakePaymentQuery_account_autopay,
  MakePaymentQuery_account_paymentInfo,
  MakePaymentQuery_account_statuses,
} from '../gql/types/MakePaymentQuery';
import { MakePaymentPaymentType } from '../types';
import { MutableRefObject, useState } from 'react';
import { IBankCardDetails } from 'components/BankCardDetails/types';
import { UpcomingPaymentsQuery_account_upcomingPayments } from '../types/UpcomingPaymentsQuery';
import { useFlags } from 'launchdarkly-react-client-sdk';
import classNames from 'classnames';
import { PaymentConfirmationButtons } from '../PaymentConfirmationButtons';
import PaymentAmountV2 from '../PaymentAmountV2';
import { H3, H4 } from '@missionlane/compass-ui';
import { PaymentFormLayout } from '../PaymentFormLayout';
import { ResponsiveKard } from 'components/General/ResponsiveKard/ResponsiveKard';

interface PaymentInputProps {
  setReviewing: (r: boolean) => void;
  paymentInfo: MakePaymentQuery_account_paymentInfo;
  upcomingPayments?: UpcomingPaymentsQuery_account_upcomingPayments[];
  autopay: MakePaymentQuery_account_autopay[];
  amount: number;
  paymentType: MakePaymentPaymentType;
  setAmountData: (p: PaymentType, a: number | null) => void;
  bankCardFormRef: MutableRefObject<IBankCardDetails | null>;
  statuses?: MakePaymentQuery_account_statuses;
}

export const PaymentInput = ({
  setReviewing,
  paymentInfo,
  upcomingPayments,
  autopay,
  amount,
  paymentType,
  setAmountData,
  bankCardFormRef,
  statuses,
}: PaymentInputProps) => {
  const { showMulticardExperience } = useFlags();

  const [cardIsValid, setCardIsValid] = useState<boolean>(false);
  const [amountIsValid, setAmountIsValid] = useState<boolean>(false);
  const { showMakePaymentV2 } = useFlags();

  /**
   * Set payment amount and type in parent, updating local
   * validity state as a side effect
   */
  const onAmountChange = (type: PaymentType, amt: number | null) => {
    setAmountIsValid(amt != null);
    setAmountData(type, amt);
  };

  const handleSubmit = () => setReviewing(true);

  const paymentInputV2 = (
    <PaymentFormLayout
      autopay={autopay[0]}
      upcomingPayments={upcomingPayments}
      statuses={statuses}
    >
      <ResponsiveKard header="Make a payment">
        <div>
          <div className="mb5">
            <H4>1. Select payment amount</H4>
          </div>
          <PaymentAmountV2
            paymentInfo={paymentInfo}
            upcomingPayments={upcomingPayments}
            onChange={onAmountChange}
            selected={paymentType}
            amount={amount}
          />
        </div>
        <div>
          <div className="mv5">
            <H4>2. Card Details</H4>
          </div>
          <BankCardDetails
            setValidCard={setCardIsValid}
            ref={bankCardFormRef}
            path="/credit/ui/graphql"
            cname={process.env.REACT_APP_VGS_COLLECT_PAYMENTS_CNAME}
          />
        </div>
        <div className="mt5">
          <PaymentConfirmationButtons
            disabled={!cardIsValid || !amountIsValid}
            onSubmit={handleSubmit}
            text="Review Payment"
          />
        </div>
      </ResponsiveKard>
    </PaymentFormLayout>
  );

  return showMakePaymentV2 ? (
    paymentInputV2
  ) : (
    <div>
      <Masonry
        className={classNames(
          `mw8 center pb7 ph3 ph0-l`,
          !showMulticardExperience && 'pt5',
        )}
        reverse
      >
        <MasonryColumn className="pt0 pt2-l pl4-l w-30-ns">
          <ScheduledPayments
            autopay={autopay[0]}
            upcomingPayments={upcomingPayments}
          />
        </MasonryColumn>
        <MasonryColumn className="w-60-l pr5-l">
          <MasonryPanel className="flex-l">
            <PaymentSectionHeading className="flex-auto-l tr-l mr3 mt3">
              1. Select a payment amount
            </PaymentSectionHeading>
            <PaymentAmount
              className="w-60-l mb3"
              paymentInfo={paymentInfo}
              upcomingPayments={upcomingPayments}
              onChange={onAmountChange}
              selected={paymentType}
              amount={amount}
            />
          </MasonryPanel>
          <MasonryPanel className="flex-l">
            <PaymentSectionHeading className="flex-auto-l tr-ns mr3">
              2. Card details
            </PaymentSectionHeading>
            <BankCardDetails
              setValidCard={setCardIsValid}
              ref={bankCardFormRef}
              path="/credit/ui/graphql"
              cname={process.env.REACT_APP_VGS_COLLECT_PAYMENTS_CNAME}
            />
          </MasonryPanel>
          <MasonryPanel className="tr mt4">
            <PaymentConfirmationButtons
              disabled={!cardIsValid || !amountIsValid}
              onSubmit={handleSubmit}
              text="Review Payment"
            />
          </MasonryPanel>
        </MasonryColumn>
      </Masonry>
    </div>
  );
};
