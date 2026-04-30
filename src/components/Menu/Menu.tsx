import { useState } from 'react';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { useOktaAuth } from '@okta/okta-react';
import { gql, useQuery } from '@apollo/client';
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownSubmenu,
  DropdownMenuFooter,
  DashLink,
  RightArrowIcon,
  ProfileIcon,
  Icon,
  NavProfile,
} from '@missionlane/react-shared-ui-library';
import { TrackService } from 'services';
import SupportPhoneLink from 'components/General/SupportPhoneLink';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import { MenuQuery } from './types/MenuQuery';
import { IssuanceType, IssuanceState } from 'graphql/globalTypes';
import { useHistory } from 'react-router-dom';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';

export const MENU_ACCOUNT_QUERY = gql`
  query MenuAccountQuery($accountId: String!) {
    account(accountId: $accountId) {
      id
      statuses {
        isChargedOff
      }
      cardDetails {
        last4
        issuanceType
        issuanceState
      }
    }
  }
`;

export const MENU_CUSTOMER_QUERY = gql`
  query MenuCustomerQuery {
    customer {
      id
      contactInfo {
        firstName
      }
    }
  }
`;

const Menu = () => {
  const { showScheduledMaintenanceOutage, showMulticardExperience } =
    useFlags();
  const history = useHistory();
  const { oktaAuth } = useOktaAuth();
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();

  const { data: accountData } = useAccountIdQuery<MenuQuery>(
    MENU_ACCOUNT_QUERY,
    {
      errorPolicy: 'all',
    },
  );

  const { data: customerData } = useQuery<MenuQuery>(MENU_CUSTOMER_QUERY, {
    errorPolicy: 'all',
  });

  function openMenu() {
    TrackService.click('Header: Profile drop down', customerAndAccountIds);
    setMenuOpen(true);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  const label = customerData?.customer?.contactInfo.firstName;

  const isNewAndPremailed =
    accountData?.account?.cardDetails?.issuanceType === IssuanceType.NEW &&
    accountData?.account?.cardDetails?.issuanceState ===
      IssuanceState.PRE_MAILED;

  const isChargedOff = accountData?.account?.statuses.isChargedOff;

  const hideAccountDetails =
    (showScheduledMaintenanceOutage &&
      showScheduledMaintenanceOutage.name !== 'OFF') ||
    isNewAndPremailed ||
    showMulticardExperience;

  return (
    <>
      <DropdownMenu
        isOpen={menuOpen}
        toggle={
          label && (
            <NavProfile
              onClick={openMenu}
              className="nowrap"
              iconClassName="dib white mr1"
            >
              <div className="link dn dib-l white">{label}</div>
            </NavProfile>
          )
        }
        close={closeMenu}
        listClassName="z-2 list ma0 pa4 pt2 mt2 bg-white right--1 right--2-l top--1"
        style={{ width: '20rem' }}
      >
        <DropdownMenuItem>
          <div
            className="pointer flex pa2 pb3 pr0 relative z-3 bg-white blue hover-indigo tr fw5 justify-end f7"
            onClick={closeMenu}
            role="button"
          >
            <ProfileIcon className="mr1 f6 dib" />
            <div className="nr2">
              {label || ''}
              <span className="ss-standard f9 v-base ml2">▾</span>
            </div>
          </div>
        </DropdownMenuItem>
        {!hideAccountDetails && (
          <DropdownMenuItem className="pv3 bt b--ink-10">
            <DashLink
              className="link pointer flex justify-between items-center blue hover-indigo"
              onClick={() => {
                // using history instead of `href` because href is meant for external links
                history.push('/details');
                TrackService.click('Account Details', customerAndAccountIds);
              }}
            >
              Account details
              <RightArrowIcon />
            </DashLink>
          </DropdownMenuItem>
        )}
        {showMulticardExperience && (
          <DropdownMenuItem className="pv3 bt b--ink-10">
            <DashLink
              className="link pointer flex justify-between items-center blue hover-indigo"
              onClick={() => {
                history.push('/my-profile');
                TrackService.click(
                  'Profile drop down: My profile',
                  customerAndAccountIds,
                );
              }}
            >
              My profile
              <RightArrowIcon />
            </DashLink>
          </DropdownMenuItem>
        )}
        <DropdownMenuItem className="pv3 bt bb b--ink-10">
          <DashLink
            className="link pointer flex justify-between items-center blue hover-indigo"
            href={process.env.REACT_APP_ZENDESK_URL}
            target="_blank"
            onClick={() => {
              TrackService.click(
                'Profile drop down: Help Center FAQ',
                customerAndAccountIds,
              );
            }}
          >
            Help Center FAQ
            <RightArrowIcon />
          </DashLink>
          <DropdownSubmenu>
            <DropdownMenuItem className="mv3 pl1">
              <DashLink
                className="blue hover-indigo"
                href={`${process.env.REACT_APP_ZENDESK_URL}/hc/en-us/requests`}
                target="_blank"
                onClick={() => {
                  TrackService.click(
                    'Profile drop down: View Messages',
                    customerAndAccountIds,
                  );
                }}
              >
                <Icon className="far fa-envelope ml" /> Messages
              </DashLink>
            </DropdownMenuItem>
            <DropdownMenuItem className="mt3 pl1">
              <SupportPhoneLink
                label={
                  <>
                    <Icon className="far fa-phone ml" /> Call support:
                  </>
                }
                className="ink blue hover-indigo"
                shouldCallRecoveries={isChargedOff}
                tracking={{
                  name: 'Profile drop down: Call Support',
                  properties: { ...customerAndAccountIds },
                }}
              />
            </DropdownMenuItem>
          </DropdownSubmenu>
        </DropdownMenuItem>
        <DropdownMenuFooter className="mt3">
          <DashLink
            role="button"
            className="blue hover-indigo pointer"
            onClick={async () => {
              TrackService.click(
                'Profile drop down: Sign out',
                customerAndAccountIds,
              );
              oktaAuth.signOut();
            }}
          >
            <Icon className="far fa-sign-out ml" /> Sign out
          </DashLink>
        </DropdownMenuFooter>
      </DropdownMenu>
    </>
  );
};

export default Menu;
