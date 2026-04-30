import React from 'react';
import {
  DashLink,
  DashLi,
  DashList,
} from '@missionlane/react-shared-ui-library';
import { TrackService } from 'services';
import SupportPhoneLink from 'components/General/SupportPhoneLink';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';
import { H4, Icon } from '@missionlane/compass-ui';
import { Kard } from '@missionlane/react-shared-ui-library';
import { KardBody } from '@missionlane/react-shared-ui-library';

interface HelpProps {
  className?: string;
}

const Help = ({ className }: HelpProps) => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  return (
    <div className={className}>
      <H4>How can we help?</H4>
      <Kard className="mt3 mb5">
        <KardBody className="pa5">
          <DashList className="mv0">
            <DashLi>
              <DashLink
                className="f7 pb3 b flex justify-between items-center"
                href={`${process.env.REACT_APP_ZENDESK_URL}/hc/en-us`}
                onClick={() =>
                  TrackService.click(
                    'Account Summary: Help Center FAQ link',
                    customerAndAccountIds,
                  )
                }
                target="_blank"
              >
                Help Center FAQ
                <Icon name="forward" color="blue" />
              </DashLink>
            </DashLi>
            <DashLi>
              <DashLink
                className="f7 pv3 b flex justify-between items-center"
                href={`${process.env.REACT_APP_ZENDESK_URL}/hc/en-us/requests/new`}
                onClick={() =>
                  TrackService.click(
                    'Account Summary: Send us a message link',
                    customerAndAccountIds,
                  )
                }
                target="_blank"
              >
                Send us a message
                <Icon name="forward" color="blue" />
              </DashLink>
            </DashLi>
            <DashLi>
              <div className="flex justify-between items-center">
                <SupportPhoneLink
                  className="f7 ink pv3 b"
                  feature="Help"
                  label="Call support:"
                  tracking={{
                    name: 'Account Summary: Call Support link',
                    properties: customerAndAccountIds,
                  }}
                />
                <Icon name="forward" color="blue" />
              </div>
            </DashLi>
          </DashList>
        </KardBody>
      </Kard>
    </div>
  );
};

export default Help;
