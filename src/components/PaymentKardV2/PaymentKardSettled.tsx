import { H2, H3 } from '@missionlane/compass-ui';
import { KardBody } from '@missionlane/react-shared-ui-library';
import { KardHeader } from '@missionlane/react-shared-ui-library';
import React from 'react';

export const PaymentKardSettled = () => {
  return (
    <div className="flex flex-column justify-center h-100">
      <KardHeader className="mb2">
        <div className=" dn-ns">
          <H2>Your account is closed</H2>
        </div>
        <div className="dn db-m db-l">
          <H3>Your account is closed</H3>
        </div>
      </KardHeader>
      <KardBody className="pt0 pb3-l pb3-ns">
        <p className="mv0 p2 black">
          We've closed your Mission Lane account. Please give us a call if you
          have any questions.
        </p>
      </KardBody>
    </div>
  );
};

export default PaymentKardSettled;
