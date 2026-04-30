import React from 'react';
import { Link } from 'react-router-dom';
import CustomerAddress from 'components/General/CustomerAddress';
import { CONTACT_US_LINK } from 'utils/constants';
import { DashLink, Button } from '@missionlane/react-shared-ui-library';

import truckSrc from 'assets/truck.png';
import SupportPhoneLink from 'components/General/SupportPhoneLink';

const Truck = () => (
  <div className="tc pv3">
    <img src={truckSrc} alt="truck illustration" />
  </div>
);

const StyledSupportPhoneLink = ({
  shouldCallRecoveries,
}: {
  shouldCallRecoveries: boolean;
}) => (
  <SupportPhoneLink
    className="ink link"
    shouldCallRecoveries={shouldCallRecoveries}
  />
);

const MessageLink = ({ children }: { children: React.ReactNode }) => (
  <DashLink href={CONTACT_US_LINK}>{children}</DashLink>
);

const ChangePINLink = ({ children }: { children: React.ReactNode }) => (
  <Link to="modify-pin" className="light-ink">
    {children}
  </Link>
);

const ActivateButton = ({ onClick }: { onClick: () => void }) => (
  <Link to="./activate" className="link">
    <Button onClick={onClick} className="w-100 w-auto-ns center db mt4">
      Activate Card
    </Button>
  </Link>
);

const ReplacementMailedContent = ({
  onActivateClicked,
}: {
  onActivateClicked: () => void;
}) => (
  <div className="ink mb5">
    <h2 className="f4-half mt0 mb4">Your card is on the way!</h2>
    <div className="fw1">
      <Truck />
      <p>
        We&rsquo;re mailing your credit card with activation instructions. It
        should arrive in 7-14 calendar days.
      </p>
      <p>
        If your card was lost or stolen, your PIN for cash advances will remain
        the same. You can always <ChangePINLink>change your PIN</ChangePINLink>{' '}
        if you'd like a new one.
      </p>
      <p>We&rsquo;re mailing your card to:</p>
      <CustomerAddress />
      <ActivateButton onClick={onActivateClicked} />
    </div>
  </div>
);

const ReplacementDelayedContent = ({
  isChargedOff,
  onActivateClicked,
}: {
  isChargedOff: boolean;
  onActivateClicked: () => void;
}) => (
  <div className="ink mb5">
    <h2 className="f4-half mt0 mb4">Still waiting for your card?</h2>
    <div className="fw1">
      <Truck />
      <p>
        It&rsquo;s been 30 days since we issued your new credit card so it
        should&rsquo;ve arrived by now.
      </p>
      <p>We mailed it to:</p>
      <CustomerAddress />
      <p>
        If you haven&rsquo;t received it,{' '}
        <MessageLink>send us a message</MessageLink> or call our customer
        support team at{' '}
        <StyledSupportPhoneLink shouldCallRecoveries={isChargedOff} />.
      </p>
      <ActivateButton onClick={onActivateClicked} />
    </div>
  </div>
);

const ReplacementReturnedContent = ({
  isChargedOff,
}: {
  isChargedOff: boolean;
}) => (
  <div className="ink mb5">
    <h2 className="f4-half mt0 mb4">We couldn&rsquo;t deliver your card</h2>
    <div className="fw1">
      <p>
        Your card was sent back. Please{' '}
        <MessageLink>send us a message</MessageLink> or call our customer
        support team at{' '}
        <StyledSupportPhoneLink shouldCallRecoveries={isChargedOff} />.
      </p>
      <p>We mailed it to:</p>
      <CustomerAddress />
    </div>
  </div>
);

export {
  ReplacementMailedContent,
  ReplacementDelayedContent,
  ReplacementReturnedContent,
};
