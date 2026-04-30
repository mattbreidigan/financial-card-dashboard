import React from 'react';
import {
  Kard,
  KardFooter,
  KardBody,
} from '@missionlane/react-shared-ui-library';
import KardHeading from 'components/Kard/KardHeading';
import KardCopy from 'components/Kard/KardCopy';
import NextLink from 'components/General/__deprecated__/NextLinkV5';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';
import { useFlags } from 'launchdarkly-react-client-sdk';
import cx from 'classnames';

const EducationKard = () => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  let { showCompassDash } = useFlags();

  return (
    <Kard className={cx({ [`mt5-l mt3`]: !showCompassDash })}>
      <div className="px0 pt5 first-child-br2 first-child-br--top bg-washed-purple tc pt6 overflow-hidden">
        <div className="b--light-purple ba bw5 w5 h5 br-pill dib v-mid flex center items-center justify-center nt7 nb6">
          <i className="fas fa-graduation-cap f-headline lh-title purple" />
        </div>
      </div>
      <KardBody>
        <KardHeading>Boost your financial literacy</KardHeading>
        <KardCopy>
          <p className="mb0">
            Watch 2–4 minute videos, designed to help you improve your financial
            health.
          </p>
        </KardCopy>
      </KardBody>
      <KardFooter>
        <NextLink
          to={`${process.env.REACT_APP_MONO_URL}/card/education/home`}
          trackingName="Account Summary: (Financial literacy) Start learning link"
          trackingProperties={customerAndAccountIds}
          openNewTab
        >
          Start learning
        </NextLink>
      </KardFooter>
    </Kard>
  );
};

export default EducationKard;
