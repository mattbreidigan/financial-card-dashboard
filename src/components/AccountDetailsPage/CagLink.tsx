import { DownloadIcon } from '@missionlane/react-shared-ui-library';
import TrackingLink from 'components/General/TrackingLink';
import { useState } from 'react';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';
import { AccountDetailsPageQuery_cagByAccountId } from './types/AccountDetailsPageQuery';

interface CagLinkProps {
  cagUrl: AccountDetailsPageQuery_cagByAccountId['url'] | undefined;
}

const CagLink = ({ cagUrl }: CagLinkProps) => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  const [cagLinkError, setCagLinkError] = useState<Error>();

  if (cagLinkError) throw cagLinkError;

  const handleOnClick = async () => {
    if (!cagUrl) {
      setCagLinkError(new Error('Account details: No cag link to display'));
    } else {
      window.open(cagUrl);
    }
  };

  return (
    <TrackingLink
      onClick={handleOnClick}
      trackingName="Account details: Download Cardholder Agreement"
      trackingProperties={customerAndAccountIds}
    >
      <div className="inline-flex justify-between items-center w-100">
        Download cardholder agreement
        <span className="pt1">
          <DownloadIcon />
        </span>
      </div>
    </TrackingLink>
  );
};

export default CagLink;
