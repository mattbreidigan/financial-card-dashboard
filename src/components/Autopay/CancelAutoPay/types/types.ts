import { PaymentType } from 'graphql/globalTypes';
import { CancelAutopay_cancelAutopay_fundingAccount } from './CancelAutopay';

export interface CancelAutopayFlowManagerData {
  id?: string;
  amount?: number;
  paymentType?: PaymentType;
  dayOfMonth?: number;
  fundingAccount?: CancelAutopay_cancelAutopay_fundingAccount;
}
