import { gql, useQuery } from '@apollo/client';
import { Breadcrumb } from 'components/General/Breadcrumbs/Breadcrumb';
import Breadcrumbs from 'components/General/Breadcrumbs/Breadcrumbs';
import { HomeBreadcrumb } from 'components/General/Breadcrumbs/common';
import PageWrapper from '../App/PageWrapper';
import Loading from '../General/Loading';
import MyProfilePageContent from './MyProfilePageContent';
import { GetMyProfileInfo } from './types/GetMyProfileInfo';

const breadcrumbs: Breadcrumb[] = [
  HomeBreadcrumb,
  {
    text: 'My profile',
  },
];

export const GET_MY_PROFILE_INFO_QUERY = gql`
  query GetMyProfileInfo {
    customer {
      id
      contactInfo {
        address {
          city
          postalCode
          state
          street1
          street2
        }
        email
        phoneNumber
      }
      financialInfo {
        annualIncome
        monthlyLiving
        eligibleForUpdate
      }
    }
  }
`;

const MyProfilePageInner = () => {
  const { data, error, loading } = useQuery<GetMyProfileInfo>(
    GET_MY_PROFILE_INFO_QUERY,
    { errorPolicy: 'all' },
  );

  if (loading) return <Loading />;

  if (!data?.customer) {
    throw error;
  }

  const {
    customer: { contactInfo, financialInfo },
  } = data;
  const { address, email, phoneNumber } = contactInfo;

  return (
    <MyProfilePageContent
      financialInfo={financialInfo}
      address={address}
      email={email}
      phoneNumber={phoneNumber}
    />
  );
};

const MyProfilePage = () => (
  <PageWrapper pageTitle={{ primaryText: 'My profile' }} greyBackground>
    <Breadcrumbs items={breadcrumbs} />
    <MyProfilePageInner />
  </PageWrapper>
);

export default MyProfilePage;
