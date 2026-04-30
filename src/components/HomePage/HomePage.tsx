import { gql, useQuery } from '@apollo/client';
import PageWrapper from 'components/App/PageWrapper';
import { useEffect } from 'react';
import { TrackService } from 'services';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';
import CreditCardsSection from './CreditCardsSection';
import { getCustomerGreeting } from './helpers';
import { HomePageQuery } from './types/HomePageQuery';

const HOME_PAGE_QUERY = gql`
  query HomePageQuery {
    customer {
      contactInfo {
        firstName
      }
    }
  }
`;

const HomePage = () => {
  const { customerId } = useCustomerAndAccountIdentifiers();
  const { data, loading } = useQuery<HomePageQuery>(HOME_PAGE_QUERY);

  const pageTitle = loading
    ? undefined
    : getCustomerGreeting(data?.customer?.contactInfo?.firstName);

  useEffect(() => {
    if (customerId) {
      TrackService.page('Account Selection', {
        customerId,
      });
    }
  }, [customerId]);

  return (
    <PageWrapper pageTitle={pageTitle} greyBackground>
      <CreditCardsSection />
    </PageWrapper>
  );
};

export default HomePage;
