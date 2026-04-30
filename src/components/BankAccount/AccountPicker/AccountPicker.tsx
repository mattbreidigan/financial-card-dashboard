import { useLazyQuery } from '@apollo/client';
import {
  SelectableList,
  SelectableListItem,
} from '@missionlane/react-shared-ui-library';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { useHistory } from 'react-router-dom';
import { GET_CUSTOMER_ID_QUERY } from '../queries';
import { MakePaymentLinkState } from '../../MakePayment/types';
import { GetCustomerIdQuery } from '../types/GetCustomerIdQuery';
import AddPlaidAccount from '../AddPlaidAccount/AddPlaidAccount';
import { useEffect, useState } from 'react';
import { FundingAccountFields } from 'queries/types/FundingAccountFields';
import plaidLogo from 'assets/plaidLogo.svg';
import { formatUSD } from 'utils/formatters';

type AtLeast<T, K extends keyof T> = Partial<T> & Pick<T, K>;

interface Props {
  className?: string;
  onChange: (fundingAccount: FundingAccountFields) => void;
  selected: AtLeast<FundingAccountFields, 'id'> | null;
  linkState: MakePaymentLinkState;
  fundingAccounts?: FundingAccountFields[];
}

/** A badge representing whether a funding account is Plaid linked */
const PlaidBadge: React.FC = () => (
  <div className="flex justify-between items-center h2 bg-haze-lightest br3 ph2 w-75 mt2">
    <p className="f8 ma0">Connected to Plaid</p>
    <img className="h1" src={plaidLogo} />
  </div>
);

const AccountPicker = ({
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
    if (id !== 'addAccount' && id !== 'plaidAddAccount') {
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
      <SelectableList
        onChange={handleChange}
        selected={selected ? selected.id.toString() : null}
      >
        {sortedFundingAccounts.map((fundingAccount) => {
          const balance = formatUSD(
            fundingAccount.balances?.[0]?.balance?.toFixed(2),
          );
          return (
            <SelectableListItem
              id={fundingAccount.id.toString()}
              key={fundingAccount.id}
            >
              <div className="flex flex-column w-100">
                <strong className="lh-solid fw6">
                  <span>{fundingAccount.bankName}</span>{' '}
                  <span>{`..${fundingAccount.numberLast4}`}</span>
                </strong>
                <p className="f8 mt2 mb0">
                  Checking
                  {!!balance && `: ${balance}`}
                </p>
                {fundingAccount.validationMethod === 'PLAID' && <PlaidBadge />}
              </div>
            </SelectableListItem>
          );
        })}
        {displayPlaidFlow && <AddPlaidAccount />}
        <SelectableListItem
          id="addAccount"
          addOption
          onClick={navigateToAddAccount}
        >
          Enter your routing and account numbers
        </SelectableListItem>
      </SelectableList>
    </div>
  );
};

export default AccountPicker;
