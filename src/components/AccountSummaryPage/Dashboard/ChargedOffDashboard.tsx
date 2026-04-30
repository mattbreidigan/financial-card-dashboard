import { Masonry, MasonryPanel } from '@missionlane/react-shared-ui-library';
import { BugsnagErrorBoundary } from 'components/General/Bugsnag';
import ContactSupportErrorPage from '../ContactSupportErrorPage';
import { Kard } from '@missionlane/react-shared-ui-library';
import { KardBody } from '@missionlane/react-shared-ui-library';

const ChargedOffDashboard = () => {
  return (
    <Masonry className="w-100 ph3 ph0-l flex flex-column flex-wrap">
      <MasonryPanel className="w-100-l">
        <Kard>
          <KardBody>Charged off dashboard (Under construction)</KardBody>
        </Kard>
      </MasonryPanel>
    </Masonry>
  );
};

const BoundChargedOffDashboard = () => (
  <BugsnagErrorBoundary FallbackComponent={ContactSupportErrorPage}>
    <ChargedOffDashboard />
  </BugsnagErrorBoundary>
);

export default BoundChargedOffDashboard;
