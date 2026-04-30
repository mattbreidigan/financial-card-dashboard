import { useHistory } from 'react-router-dom';
import { AccountSummaryCard } from 'components/AccountSummaryCard/AccountSummaryCard';
import { GetCreditCards } from './types/GetCreditCards';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';
import { TrackService } from 'services';

export interface CreditCardsListProps {
  creditCards?: GetCreditCards['creditCards'];
}

export const CreditCardsList = ({ creditCards = [] }: CreditCardsListProps) => {
  const { customerId } = useCustomerAndAccountIdentifiers();
  const history = useHistory();

  return (
    <div>
      {creditCards.map(
        ({
          id,
          availableCredit,
          currentBalance,
          cardLast4,
          name,
          securedCardInfo,
        }) => (
          <div key={id} className="mv4">
            <AccountSummaryCard
              availableCredit={availableCredit}
              cardName={name}
              cardLast4={cardLast4}
              currentBalance={currentBalance}
              securityDeposit={securedCardInfo?.currentAmount?.value}
              onClick={() => {
                TrackService.click('Account Selection: Account Card', {
                  customerId,
                  accountId: id,
                });
                history.push(`/account/${id}/summary`);
              }}
              // TODO: Add disabled logic here
            />
          </div>
        ),
      )}
    </div>
  );
};
