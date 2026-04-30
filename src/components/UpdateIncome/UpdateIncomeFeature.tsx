import { gql, useQuery } from '@apollo/client';
import Loading from 'components/General/Loading';
import { Redirect } from 'react-router';
import UpdateIncomeForm from './UpdateIncomeForm/UpdateIncomeForm';
import { useFlags } from 'launchdarkly-react-client-sdk';
import GenericServiceFallBackFull, {
  GenericServiceFallBackFullPage,
} from '../GenericFallbacks/GenericServiceFallBackFull';
import PageWrapper from 'components/App/PageWrapper';
import { Temp_MulticardBreadcrumbs } from 'components/General/Breadcrumbs/temp_MulticardBreadcrumbs';
import { HomeBreadcrumb } from 'components/General/Breadcrumbs/common';

const breadcrumbs = [
  HomeBreadcrumb,
  {
    text: 'My profile',
    link: 'my-profile',
  },
  {
    text: 'Edit financial information',
  },
];

const GET_FINANCIAL_INFO = gql`
  query GetFinancialInfo {
    customer {
      id
      financialInfo {
        annualIncome
        monthlyLiving
        eligibleForUpdate
      }
    }
  }
`;

const UpdateIncome = () => {
  const { data, loading, error } = useQuery(GET_FINANCIAL_INFO);

  const { monthlyLiving, annualIncome, eligibleForUpdate } =
    data?.customer?.financialInfo || {};

  if (error) {
    return <GenericServiceFallBackFull />;
  }

  if (loading) {
    return <Loading />;
  }

  if (!eligibleForUpdate) {
    return <Redirect to=".." />;
  }

  return (
    <div className="center mw7 mb5">
      <div className="pa5 bg-white">
        <UpdateIncomeForm
          annualIncome={annualIncome}
          monthlyLiving={monthlyLiving}
        />
      </div>
    </div>
  );
};

const UpdateIncomeFeature = () => {
  const { showUpdateIncome } = useFlags();

  if (!showUpdateIncome) {
    return <GenericServiceFallBackFullPage />;
  }
  return (
    <PageWrapper
      greyBackground
      pageTitle={{ primaryText: 'Edit financial information' }}
    >
      <Temp_MulticardBreadcrumbs items={breadcrumbs} />
      <UpdateIncome />
    </PageWrapper>
  );
};

export default UpdateIncomeFeature;
