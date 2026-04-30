import { FlowManager } from '@missionlane/react-shared-ui-library';
import FlowHeader from 'components/General/FlowHeader';
import PreviousLink from 'components/General/PreviousLink';
import ActivationForm from './ActivationForm';
import ActivationSuccess from './ActivationSuccess';
import { gql } from '@apollo/client';
import Loading from 'components/General/Loading';
import { Redirect, useHistory } from 'react-router-dom';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import { useFlags } from 'launchdarkly-react-client-sdk';
import GenericServiceFallBackFull, {
  GenericServiceFallBackFullPage,
} from '../GenericFallbacks/GenericServiceFallBackFull';
import PageWrapper from 'components/App/PageWrapper';
import { useAccountSummaryPath } from 'utils/hooks/useAccountSummaryPath';
import {
  ActivationQuery,
  ActivationQueryVariables,
} from './types/ActivationQuery';
import { ActivationDisabled } from './ActivationDisabled';
import { useAccountPageTitle } from 'components/Account/useAccountPageTitle';
import { AccountBreadcrumbs } from 'components/Account/AccountBreadcrumbs';

export const ACTIVATION_QUERY = gql`
  query ActivationQuery($accountId: String!) {
    account(accountId: $accountId) {
      id
      activationEligibility {
        eligible
      }
    }
  }
`;

const flowManagerDefaults = {
  nextStep: () => undefined,
};

const Activation = () => {
  const accountSummaryPath = useAccountSummaryPath();
  const history = useHistory();
  const { showMulticardExperience } = useFlags();
  const { loading, data, error } = useAccountIdQuery<
    ActivationQuery,
    ActivationQueryVariables
  >(ACTIVATION_QUERY);
  const { eligible } = data?.account?.activationEligibility || {};
  const pageTitle = useAccountPageTitle('Activate card');

  if (error) {
    return <GenericServiceFallBackFull />;
  }

  if (loading) {
    return <Loading />;
  }

  if (!eligible) {
    return <Redirect to={accountSummaryPath} />;
  }

  return (
    <PageWrapper greyBackground={showMulticardExperience} pageTitle={pageTitle}>
      {!showMulticardExperience && (
        <FlowHeader
          header="Activate your credit card"
          linkComponent={<PreviousLink />}
        />
      )}
      <AccountBreadcrumbs items={[{ text: 'Activate card' }]} />

      <div className="center mw7 mb5">
        <div className="pa5 bg-white">
          <FlowManager>
            <ActivationForm {...flowManagerDefaults} />
            <ActivationSuccess
              onOk={() => history.replace(accountSummaryPath)}
            />
          </FlowManager>
        </div>
      </div>
    </PageWrapper>
  );
};

const ActivationFeature = () => {
  const { showActivation } = useFlags();

  if (!showActivation) {
    return (
      <GenericServiceFallBackFullPage customContent={<ActivationDisabled />} />
    );
  }

  return <Activation />;
};

export default ActivationFeature;
