import { useFlags } from 'launchdarkly-react-client-sdk';
import { useHistory } from 'react-router-dom';
import ChangeAddressContainer from './ChangeAddressContainer/ChangeAddressContainer';
import PageWrapper from 'components/App/PageWrapper';
import { Breadcrumb } from 'components/General/Breadcrumbs/Breadcrumb';
import { Temp_MulticardBreadcrumbs } from 'components/General/Breadcrumbs/temp_MulticardBreadcrumbs';
import { HomeBreadcrumb } from 'components/General/Breadcrumbs/common';

const breadcrumbs: Breadcrumb[] = [
  HomeBreadcrumb,
  {
    text: 'My profile',
    link: 'my-profile',
  },
  {
    text: 'Edit address',
  },
];

export const ChangeAddressFeature = () => {
  const history = useHistory();
  const { showChangeAddress } = useFlags();

  if (!showChangeAddress) {
    history.replace('/');
    return null;
  }

  return (
    <PageWrapper greyBackground pageTitle={{ primaryText: 'Edit address' }}>
      <Temp_MulticardBreadcrumbs items={breadcrumbs} />
      <ChangeAddressContainer />
    </PageWrapper>
  );
};

export default ChangeAddressFeature;
