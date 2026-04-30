import { Title } from "components/TitleBar/TitleBar";
import { MemoryRouter } from "react-router-dom";
import { PageHeader } from "../PageHeader";
import GenericFallbackFull from "components/GenericFallbacks/GenericFallbackFull";
import { BugsnagErrorBoundary } from "components/General/Bugsnag";

jest.mock('components/GenericFallbacks/GenericFallbackFull')

const PageWrapper: React.FC<{pageTitle?: Title}> = ({ children, pageTitle }) => {
  return (
    <MemoryRouter>
      <BugsnagErrorBoundary FallbackComponent={GenericFallbackFull}>
      <PageHeader pageTitle={pageTitle} />
      {children}
      </BugsnagErrorBoundary>
    </MemoryRouter>
  );
}

export default PageWrapper;
