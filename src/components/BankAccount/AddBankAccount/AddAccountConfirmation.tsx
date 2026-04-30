import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  KeyValueTable,
  KeyValueTBody,
  KeyValueTD,
  KeyValueTH,
  KeyValueTR,
  Button,
  CheckIcon,
} from '@missionlane/react-shared-ui-library';
import FlowHeader from 'components/General/FlowHeader';
import { TrackService } from 'services';
import { AddAccountData } from './AddAccount';

interface LocationState {
  text?: string;
  referrer?: string;
  data?: AddAccountData;
  prevState: {
    text?: string;
    referrer?: string;
    data: AddAccountData;
  };
}
interface ConfirmationProps {
  data: AddAccountData;
}

const Confirmation = ({ data }: ConfirmationProps) => {
  const location = useLocation<LocationState>();

  const { numberLast4, bankName, routingNumber } = data?.fundingAccount || {};

  useEffect(() => {
    TrackService.page('Account Add Success');
  }, []);

  // if we're navigating from a location that did not set a specific referrer state,
  // default to returning to dashboard
  let pathname = '/';
  let state = {};
  let returnText = 'Return to dashboard';

  if (location.state && location.state.referrer && location.state.text) {
    pathname = location.state.referrer;
    returnText = location.state.text;
    if (data && location.state.prevState) {
      state = {
        ...location.state.prevState,
        data: {
          ...location.state.prevState.data,
          fundingAccount: data?.fundingAccount,
        },
      };
    }
  }

  return (
    <div>
      <FlowHeader header="Bank account added" />
      <div className="mw8 center ph3 mb7 ph0-l flex-l">
        <div className="w-40-l w-50-m">
          <p className="sans-serif b mb4 ink">
            <CheckIcon className="green mr2" />
            Your account is ready to use
          </p>
          <KeyValueTable>
            <KeyValueTBody>
              <KeyValueTR>
                <KeyValueTH className="fw7 w-50 ink">Bank</KeyValueTH>
                <KeyValueTD className="w-50 fw5 ink-70">{bankName}</KeyValueTD>
              </KeyValueTR>
              <KeyValueTR>
                <KeyValueTH className="fw7 w-50 ink">Routing no.</KeyValueTH>
                <KeyValueTD className="w-50 fw5 ink-70">
                  {routingNumber}
                </KeyValueTD>
              </KeyValueTR>
              <KeyValueTR>
                <KeyValueTH className="fw7 w-50 ink">Account no.</KeyValueTH>
                <KeyValueTD className="w-50 fw5 ink-70 fs-hide">
                  {numberLast4}
                </KeyValueTD>
              </KeyValueTR>
            </KeyValueTBody>
          </KeyValueTable>
          <Link to={{ pathname, state }}>
            <Button fullWidth secondary className="mt3">
              {returnText}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Confirmation;
