import React, { ReactNode } from 'react';
import { CONTACT_US_LINK } from '../../../utils/constants';
import SupportPhoneLink from '../../General/SupportPhoneLink';

const SupportLink = ({ children }: { children: ReactNode }) => (
  <a className="link blue hover-indigo" href={CONTACT_US_LINK}>
    {children}
  </a>
);

export const UpdateIncomeErrorPanel = () => {
  return (
    <div
      data-testid="update-income-error-panel"
      className="db tl f6 ink bg-white bg-washed-red b--red red white pv3 ph3 br1 sans-serif"
    >
      <ul className="list pa0 ma0">
        <li>
          We're having trouble updating your income right now. Please send us a{' '}
          <SupportLink>message</SupportLink>, or call us at{' '}
          <SupportPhoneLink className="blue hover-indigo link" /> Monday through
          Friday from 9am to 8pm ET.
        </li>
      </ul>
    </div>
  );
};
