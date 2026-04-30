import { useLazyQuery } from '@apollo/client';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { useHistory } from 'react-router-dom';
import { GET_CUSTOMER_ID_QUERY } from '../queries';
import { MakePaymentLinkState } from '../../MakePayment/types';
import { GetCustomerIdQuery } from '../types/GetCustomerIdQuery';
import { useEffect, useState } from 'react';
import { FundingAccountFields } from 'queries/types/FundingAccountFields';
import { formatUSD } from 'utils/formatters';
import { List, ListItem } from '@missionlane/compass-ui';
import AddPlaidAccountV2 from '../AddPlaidAccount/AddPlaidAccountV2';

type AtLeast<T, K extends keyof T> = Partial<T> & Pick<T, K>;

interface Props {
  className?: string;
  onChange: (fundingAccount: FundingAccountFields) => void;
  selected: AtLeast<FundingAccountFields, 'id'> | null;
  linkState: MakePaymentLinkState;
  fundingAccounts?: FundingAccountFields[];
}

const AccountPickerV2 = ({
  className,
  onChange,
  fundingAccounts = [],
  selected,
  linkState,
}: Props) => {
  const history = useHistory();
  const { enablePlaidFlow, enablePlaidSpecificUsers } = useFlags();
  const [displayPlaidFlow, setDisplayPlaidFlow] = useState(false);

  //Temporal solution in order to allow specific users to test the plaid flow on production
  //It will be removed and updated on the future.
  const [getCustomerId] = useLazyQuery<GetCustomerIdQuery>(
    GET_CUSTOMER_ID_QUERY,
    {
      onCompleted: (customerIdData) => {
        const usersIds = [
          '2050562086',
          '10000000007',
          '1882497671',
          '10000600772',
          '1387635443',
          '10000385431',
        ];

        const { customer } = customerIdData || {};
        if (customer?.id) {
          setDisplayPlaidFlow(usersIds.indexOf(customer.id) > -1);
        }
      },
    },
  );

  function handleChange(id: string) {
    switch (id) {
      case 'plaidAddAccount':
        break; // this functionality is built into <AddPlaidAccount/> Component
      case 'addAccount':
        navigateToAddAccount();
        break;
      default:
        onChange(
          fundingAccounts.filter(
            (fundingAccount) => fundingAccount.id.toString() === id,
          )[0],
        );
    }
  }

  function navigateToAddAccount() {
    history.push({ pathname: '/add-bank-account', state: linkState });
  }

  /* funding accounts with default account at beginning of array */
  const sortedFundingAccounts = [...fundingAccounts].sort((fundingAccount) =>
    fundingAccount.isDefault ? -1 : 1,
  );

  useEffect(() => {
    if (!enablePlaidFlow && enablePlaidSpecificUsers) {
      getCustomerId();
    } else {
      setDisplayPlaidFlow(enablePlaidFlow);
    }
  }, [enablePlaidFlow, enablePlaidSpecificUsers]);

  return (
    <div id="account-picker" className={className}>
      <List
        variant="selectable"
        onChange={(id) => handleChange(id)}
        selected={selected ? selected.id.toString() : null}
      >
        {sortedFundingAccounts.map((fundingAccount) => {
          const balance = formatUSD(
            fundingAccount.balances?.[0]?.balance?.toFixed(2),
          );
          return (
            <ListItem
              key={fundingAccount.id}
              id={fundingAccount.id.toString()}
              label={`${fundingAccount.bankName}..${fundingAccount.numberLast4}`}
              description={`Checking ${balance ? balance : ''}`}
              iconProps={{ icon: 'bank', iconColor: 'green' }}
            />
          );
        })}
        {displayPlaidFlow && (
          <ListItem id="plaidAddAccount">
            <AddPlaidAccountV2 />
          </ListItem>
        )}
        <ListItem
          id="addAccount"
          label="Add a Bank Account"
          description="Connect account manually with a routing and account number"
          iconProps={{
            icon: 'plus',
            iconColor: 'blue',
            rightIcon: 'forward',
            rightIconColor: 'blue',
          }}
        />
      </List>
    </div>
  );
};

export default AccountPickerV2;
