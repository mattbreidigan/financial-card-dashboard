import { PaymentType } from 'graphql/globalTypes';
import { AddUpdateAutopay_account_autopay_fundingAccount } from '../types/AddUpdateAutopay';

export type AutoPayFormPaymentType = PaymentType | undefined;

export interface AutopayFormFlowManagerData {
  amount: number;
  paymentType: AutoPayFormPaymentType;
  dayOfMonth: number;
  fundingAccount: AddUpdateAutopay_account_autopay_fundingAccount;
  id?: string;
}
