import { gql } from '@apollo/client';
import { B, P3 } from '@missionlane/compass-ui';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import { GetCashAdvanceInfo } from './types/GetCashAdvanceInfo';

export const cashAdvanceInfoQuery = gql`
  query GetCashAdvanceInfo($accountId: String!) {
    account(accountId: $accountId) {
      pricingDetails {
        cashAdvanceFeeExempt
        cashAdvanceApr
      }
    }
  }
`;

const CashAdvanceText = () => {
  const { data } = useAccountIdQuery<GetCashAdvanceInfo>(cashAdvanceInfoQuery);

  const getDynamicCashAdvanceText = () => {
    if (data?.account?.pricingDetails) {
      const { cashAdvanceFeeExempt, cashAdvanceApr } =
        data.account.pricingDetails;
      return (
        <>
          {cashAdvanceApr ? (
            <>
              , which have&nbsp;a&nbsp;
              <B color="ink">{cashAdvanceApr}% APR</B>
              {!cashAdvanceFeeExempt && (
                <>
                  &nbsp;plus a&nbsp;
                  <B color="ink">3% or $10 fee </B>
                  (whichever's greater)
                </>
              )}
            </>
          ) : (
            <>
              an APR
              {!cashAdvanceFeeExempt && ' and a fee'}
            </>
          )}
        </>
      );
    }

    return null;
  };

  return (
    <P3>
      Your PIN is <B color="ink">only</B> for cash advances
      {getDynamicCashAdvanceText()}. You don’t need it to make purchases.
    </P3>
  );
};

export default CashAdvanceText;
