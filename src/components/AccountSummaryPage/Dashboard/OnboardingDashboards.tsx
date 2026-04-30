import { FC, useEffect } from 'react';
import { Link } from 'react-router-dom-v5-compat';

import { gql } from '@apollo/client';
import {
  Masonry as M,
  MasonryPanel as MP,
  Kard,
  KardBody,
  Button,
} from '@missionlane/react-shared-ui-library';
import { H4, Icon, Spacing } from '@missionlane/compass-ui';

import TruckHeader from 'assets/truckHeader.png';
import Hourglass from 'assets/hourglass.png';
import ReturnedCard from 'assets/returnedCard.png';
import Exclamation from 'assets/exclamation.svg';

import Help from 'components/Help';
import CustomerAddress from 'components/General/CustomerAddress';
import OnboardingAutoPayKard from './OnboardingAutoPayKard';
import EducationKard from 'components/Education';
import KardCopy from 'components/Kard/KardCopy';
import NextLink from 'components/General/NextLink';
import TrackingLink from 'components/General/TrackingLink';
import Loading from 'components/General/Loading';

import { TrackService } from 'services';

import redirectTo from 'utils/redirectTo';
import { CONTACT_US_LINK } from 'utils/constants';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import { useFlags } from 'launchdarkly-react-client-sdk';
import SupportPhoneLink from 'components/General/SupportPhoneLink';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';
import OnBoardingAccount from './OnBoardingAccount/OnBoardingAccount';
import { FundingAccounts_fundingAccounts } from 'queries/types/FundingAccounts';
import { ACH_FUNDING_ACCOUNTS_QUERY } from 'queries/fundingAccountQueries';

// TODO: refactor this file into separate components within an OnboardingDashboards directory.

export const CHARGED_OFF_QUERY = gql`
  query ChargedOffQuery($accountId: String!) {
    account(accountId: $accountId) {
      id
      statuses {
        isChargedOff
      }
    }
  }
`;

const BlockQuote: FC = ({ children }) => (
  <div className="ml2 pv2 ph3 bl bw2 b--ink-10">{children}</div>
);

const MailingCopy = () => (
  <KardCopy>
    <p>
      We're mailing your credit card with activation instructions. It should
      arrive in 7-14 calendar days.
    </p>
    <p>
      <p>We&rsquo;re mailing it to:</p>
      <BlockQuote>
        <CustomerAddress />
      </BlockQuote>
    </p>
  </KardCopy>
);

const onClickToZendesk = () => {
  redirectTo(`${process.env.REACT_APP_ZENDESK_URL}/hc/en-us/requests`);
};

const SupportLink: FC = ({ children }) => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  return (
    <TrackingLink
      trackingName="Support Link"
      trackingProperties={customerAndAccountIds}
      to={CONTACT_US_LINK}
    >
      {children}
    </TrackingLink>
  );
};

interface ScaffoldingProps {
  leftColumn: React.ReactNode;
  rightColumn: React.ReactNode;
}

export const Scaffolding = ({ leftColumn, rightColumn }: ScaffoldingProps) => (
  <div className="mw8 center mb6">
    <M className="mt4">
      <div className="flex flex-row-l flex-column flex-wrap w-100">
        <MP className="w-50-l pr3-l mb3 mb0-l">{leftColumn}</MP>
        <MP className="w-50-l pl3-l">{rightColumn}</MP>
      </div>
    </M>
  </div>
);

const displayAutoPayKard = (
  enablePlaidOnboarding: boolean,
  fundingAccounts: FundingAccounts_fundingAccounts[],
) => {
  return (
    !enablePlaidOnboarding ||
    (enablePlaidOnboarding && fundingAccounts.length > 0)
  );
};

const AutoPayContainer: FC = ({ children }) => {
  const { enablePlaidOnboarding } = useFlags();
  const { loading, data } = useAccountIdQuery(ACH_FUNDING_ACCOUNTS_QUERY);

  const fundingAccounts = data?.fundingAccounts || [];

  if (loading) return null;

  return (
    <Scaffolding
      leftColumn={children}
      rightColumn={
        <>
          {enablePlaidOnboarding && (
            <OnBoardingAccount fundingAccounts={fundingAccounts} />
          )}
          {displayAutoPayKard(enablePlaidOnboarding, fundingAccounts) && (
            <OnboardingAutoPayKard className="mb5" />
          )}
          <EducationKard />
          <Help className="mt5" />
        </>
      }
    />
  );
};

const EducationContainer: FC = ({ children }) => (
  <Scaffolding
    leftColumn={children}
    rightColumn={
      <>
        <EducationKard />
        <Help className="mt5" />
      </>
    }
  />
);

const DeliveryCard: FC<{
  heading: string;
  image: { src: string; alt: string };
  showAccountDetailsLink?: boolean;
}> = ({ children, heading, image, showAccountDetailsLink = true }) => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  return (
    <Kard>
      <img {...image} />
      <KardBody>
        <div className="nb3 flex flex-wrap items-center-ns justify-between-ns flex-column flex-row-ns">
          {heading && <H4 style={{ marginBottom: Spacing.xm }}>{heading}</H4>}
          {showAccountDetailsLink && (
            <NextLink
              style={{ marginBottom: Spacing.xm }}
              trackingName="Account Summary: Account details link"
              trackingProperties={customerAndAccountIds}
              to="../details"
            >
              Account details
            </NextLink>
          )}
        </div>
        {children}
      </KardBody>
    </Kard>
  );
};

const ActivateCardCTA = () => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  return (
    <div>
      <H4>Have your card?</H4>
      <br />
      <Link
        to="../activate"
        onClick={() => {
          TrackService.click(
            'Account Summary: Activate card button',
            customerAndAccountIds,
          );
        }}
      >
        <Button className="mt3">Activate Card</Button>
      </Link>
    </div>
  );
};

// TODO: redefine this experience with design.
export const NoAccountDashboard = () => {
  const { customerId } = useCustomerAndAccountIdentifiers();
  useEffect(() => {
    if (customerId) TrackService.page('Dashboard No Account', { customerId });
  }, [customerId]);

  return (
    <EducationContainer>
      <DeliveryCard
        image={{ src: TruckHeader, alt: 'truck' }}
        heading="Your card is on the way!"
        showAccountDetailsLink={false}
      >
        <MailingCopy />
      </DeliveryCard>
    </EducationContainer>
  );
};

export const PreCardMailedDashboard = () => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  useEffect(() => {
    if (customerAndAccountIds.customerId) {
      TrackService.page(
        'Dashboard Pre-Mailed Activation',
        customerAndAccountIds,
      );
    }
  }, [customerAndAccountIds.customerId]);

  return (
    <AutoPayContainer>
      <DeliveryCard
        image={{ src: TruckHeader, alt: 'truck' }}
        heading="Your card is on the way!"
      >
        <MailingCopy />
      </DeliveryCard>
    </AutoPayContainer>
  );
};

export const CardMailedDashboard = () => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  useEffect(() => {
    if (customerAndAccountIds.customerId) {
      TrackService.page('Dashboard Mailed Activation', customerAndAccountIds);
    }
  }, [customerAndAccountIds.customerId]);

  return (
    <AutoPayContainer>
      <DeliveryCard
        image={{ src: TruckHeader, alt: 'truck' }}
        heading="Your card is on the way"
      >
        <MailingCopy />
        <ActivateCardCTA />
      </DeliveryCard>
    </AutoPayContainer>
  );
};

export const CardDelayedDashboard = () => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  const { loading, data } = useAccountIdQuery(CHARGED_OFF_QUERY);
  const { isChargedOff } = data?.account?.statuses || {};

  useEffect(() => {
    if (customerAndAccountIds.customerId) {
      TrackService.page('Dashboard Delayed Activation', customerAndAccountIds);
    }
  }, [customerAndAccountIds.customerId]);

  if (loading) return <Loading />;

  return (
    <AutoPayContainer>
      <DeliveryCard
        image={{ src: Hourglass, alt: 'hourglass' }}
        heading="Still waiting for your card?"
      >
        <KardCopy>
          <p>
            It&rsquo;s been 30 days since we issued your credit card so it
            should&rsquo;ve arrived by now.
          </p>
          <p>We mailed it to:</p>
          <BlockQuote>
            <CustomerAddress />
          </BlockQuote>
          <p>
            If you haven&rsquo;t received it,{' '}
            <SupportLink>send us a message</SupportLink> or call our customer
            support team at{' '}
            <SupportPhoneLink
              feature="Card Delayed"
              className="inline-link hover-indigo"
              shouldCallRecoveries={isChargedOff}
            />
            .
          </p>
          <ActivateCardCTA />
        </KardCopy>
      </DeliveryCard>
    </AutoPayContainer>
  );
};

export const DeliveryFailedDashboard = () => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  const { loading, data } = useAccountIdQuery(CHARGED_OFF_QUERY);
  const { isChargedOff } = data?.account?.statuses || {};

  useEffect(() => {
    if (customerAndAccountIds.customerId) {
      TrackService.page(
        'Dashboard Delivery Failed Activation',
        customerAndAccountIds,
      );
    }
  }, [customerAndAccountIds.customerId]);

  if (loading) return <Loading />;

  return (
    <EducationContainer>
      <DeliveryCard
        image={{ src: ReturnedCard, alt: 'returned card' }}
        heading="We couldn't deliver your card"
      >
        <KardCopy>
          <p>
            Your credit card was sent back. Please{' '}
            <SupportLink>send us a message</SupportLink> or call our customer
            support team at{' '}
            <SupportPhoneLink
              feature="Card Delivery Failed"
              className="inline-link hover-indigo"
              shouldCallRecoveries={isChargedOff}
            />
            .
          </p>
          <p>We mailed it to:</p>
          <BlockQuote>
            <CustomerAddress />
          </BlockQuote>
          <div className="flex flex-wrap justify-between mt4">
            <NextLink
              trackingName="Send Message"
              trackingProperties={customerAndAccountIds}
              to={CONTACT_US_LINK}
            >
              Send us a message
            </NextLink>
            <SupportPhoneLink
              className="pv3 hover-indigo justify-between"
              shouldCallRecoveries={isChargedOff}
              hideNumber
              feature="Card Delivery Failed"
            >
              Call us
              <Icon name="forward" color="blue" />
            </SupportPhoneLink>
          </div>
        </KardCopy>
      </DeliveryCard>
    </EducationContainer>
  );
};

export const CardActivationFraudDashboard = () => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  useEffect(() => {
    if (customerAndAccountIds.customerId) {
      TrackService.page('Dashboard Fraud Activation', customerAndAccountIds);
    }
  }, [customerAndAccountIds.customerId]);

  return (
    <EducationContainer>
      <DeliveryCard
        heading=""
        image={{ src: Exclamation, alt: 'Exclamation' }}
        showAccountDetailsLink={false}
      >
        <KardCopy>
          <p>
            We take security and privacy very seriously at Mission Lane.
            That&apos;s why we take a second look at every account after
            application. During this review, we noticed some inconsistencies in
            your information, so, for your security,{' '}
            <strong>we&apos;ve temporarily restricted your account.</strong>
          </p>
          <p>
            To resolve this restriction so that you can activate and use your
            Mission Lane card, go here:
          </p>
          <div className="tc">
            <Button onClick={onClickToZendesk}> Take Action </Button>
          </div>
          <p>
            We&apos;re sorry for the inconvenience, and we want you to know that
            we&apos;re committed to safeguarding the security of all of our
            cardholders.
          </p>
        </KardCopy>
      </DeliveryCard>
    </EducationContainer>
  );
};
