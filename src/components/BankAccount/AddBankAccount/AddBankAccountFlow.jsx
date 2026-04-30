import React from 'react';
import { FlowManager } from '@missionlane/react-shared-ui-library';
import AddAccount from './AddAccount';
import AddAccountConfirmation from './AddAccountConfirmation';
import PageWrapper from 'components/App/PageWrapper';

const AddBankAccountFlow = () => (
  <PageWrapper>
    <FlowManager className="flex-auto">
      <AddAccount />
      <AddAccountConfirmation />
    </FlowManager>
  </PageWrapper>
);

export default AddBankAccountFlow;
