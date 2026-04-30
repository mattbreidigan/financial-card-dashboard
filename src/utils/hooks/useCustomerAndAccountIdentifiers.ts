import { useLazyQuery } from '@apollo/client';
import { useAccount } from 'components/Auth/AccountContext';
import { GET_CUSTOMER_ID_QUERY } from 'components/BankAccount/queries';
import { GetCustomerIdQuery } from 'components/BankAccount/types/GetCustomerIdQuery';
import { useRiskAuth } from 'components/RiskAuthProvider';
import { useEffect } from 'react';

export const useCustomerAndAccountIdentifiers = () => {
  const { accountId } = useAccount();
  const [getCustomerId, { data }] = useLazyQuery<GetCustomerIdQuery>(
    GET_CUSTOMER_ID_QUERY,
  );
  const { isAuthenticated } = useRiskAuth();

  useEffect(() => {
    if (isAuthenticated) {
      getCustomerId();
    }
  }, [isAuthenticated]);

  const customerId = data?.customer?.id;

  return {
    // accountId defaults to empty string in context
    accountId: accountId || undefined,
    customerId,
  };
};
