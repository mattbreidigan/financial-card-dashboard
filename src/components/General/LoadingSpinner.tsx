import Lockup from 'components/General/Lockup';
import PageWrapper from 'components/App/PageWrapper';
import { LoadingIndicator } from '@missionlane/compass-ui';

const LoadingSpinner = () => (
  <Lockup id="loading">
    <span data-testid="loading">
      <LoadingIndicator size="large" />
    </span>
  </Lockup>
);

export const LoadingSpinnerPage = () => (
  <PageWrapper>
    <LoadingSpinner />
  </PageWrapper>
);

export default LoadingSpinner;
