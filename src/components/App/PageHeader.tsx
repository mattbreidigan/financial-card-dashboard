import { Link } from 'react-router-dom';
import { Header as GenericHeader } from '@missionlane/react-shared-ui-library';
import { H1 } from '@missionlane/compass-ui';
import Menu from '../Menu/Menu';
import TitleBar, { Title } from '../TitleBar/TitleBar';
import { useRiskAuth } from 'components/RiskAuthProvider';
import missionLaneLogo from 'assets/missionLaneLogo.svg';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';
import { TrackService } from 'services';

interface PageHeaderProps {
  pageTitle?: Title;
}

export const PageHeader = ({ pageTitle }: PageHeaderProps) => {
  const { isAuthenticated } = useRiskAuth();
  const { showMulticardExperience } = useFlags();
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();

  // temporarily hide page title on non-home pages, unless
  // in multicard experience - remove once multicard is fully
  // adopted
  const temp_showPageTitle =
    showMulticardExperience || window.location.pathname === '/';

  return (
    <GenericHeader className="ph5 ph3-l pv3 bg-pine">
      <div className="flex justify-between mw8 center relative">
        <div className="flex flex-column">
          <HeaderLogo
            linkTo="/"
            onClick={() => {
              TrackService.click(
                'Header: Mission Lane logo',
                customerAndAccountIds,
              );
            }}
          />
          {temp_showPageTitle && pageTitle && <TitleBar title={pageTitle} />}
        </div>
        {isAuthenticated && <Menu />}
      </div>
    </GenericHeader>
  );
};

interface HeaderLogoProps {
  linkTo: string;
  onClick?: () => void;
}

const HeaderLogo = ({ linkTo, onClick }: HeaderLogoProps) => (
  <H1>
    <Link className="db" to={linkTo} onClick={onClick}>
      <img
        src={missionLaneLogo}
        alt="Mission Lane Logo"
        style={{ width: 100 }}
      />
    </Link>
  </H1>
);
