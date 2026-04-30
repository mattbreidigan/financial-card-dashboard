import { gql, useQuery } from '@apollo/client';
import { H4, LoadingIndicator } from '@missionlane/compass-ui';
import ContactSupportErrorPage from 'components/AccountSummaryPage/ContactSupportErrorPage';
import { BugsnagErrorBoundary } from 'components/General/Bugsnag';
import { CreditCardsList } from './CreditCardsList';
import { checkIfSomeCreditCardsAreHydrated } from './helpers';
import { GetCreditCards } from './types/GetCreditCards';

const GET_CREDIT_CARDS_QUERY = gql`
  query GetCreditCards {
    creditCards {
      id
      availableCredit
      currentBalance
      cardLast4
      name
      securedCardInfo {
        currentAmount {
          value
        }
      }
    }
  }
`;

const CreditCardsSection = () => {
  const { loading, data } = useQuery<GetCreditCards>(GET_CREDIT_CARDS_QUERY, {
    errorPolicy: 'all',
  });

  const creditCards = data?.creditCards;
  if (
    !loading &&
    (!creditCards ||
      !creditCards?.length ||
      !checkIfSomeCreditCardsAreHydrated(creditCards))
  ) {
    throw new Error('No credit card data to display');
  }

  return (
    <div>
      <H4>Credit cards</H4>
      {loading ? (
        <LoadingIndicator />
      ) : (
        <CreditCardsList creditCards={creditCards} />
      )}
    </div>
  );
};

const BoundCreditCardsSection = () => (
  <BugsnagErrorBoundary FallbackComponent={ContactSupportErrorPage}>
    <CreditCardsSection />
  </BugsnagErrorBoundary>
);

export default BoundCreditCardsSection;
