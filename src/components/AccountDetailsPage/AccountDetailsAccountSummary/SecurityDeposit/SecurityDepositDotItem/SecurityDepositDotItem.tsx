import { formatCents } from '@missionlane/js-utils';
import { Link } from '@missionlane/compass-ui';
import { useState } from 'react';
import SecurityDepositModal from './SecurityDepositModal/SecurityDepositModal';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import { TrackService } from 'services';
import { GET_SECURITY_DEPOSIT_QUERY } from 'queries';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';
import { DescriptionList } from 'components/General/DescriptionList/DescriptionList';

const SecurityDepositDotItem = () => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const { data, loading, error } = useAccountIdQuery(
    GET_SECURITY_DEPOSIT_QUERY,
  );
  const securityDeposit = data?.account?.securityDeposit;

  if (loading || error || !securityDeposit) return null;

  const { currentAmount } = securityDeposit;

  function openModal() {
    TrackService.click(
      'Account details: Secured Card Deposit Info',
      customerAndAccountIds,
    );
    setIsModalOpen(true);
  }
  function closeModal() {
    TrackService.click(
      'Account details: Close Deposit Explanation',
      customerAndAccountIds,
    );
    setIsModalOpen(false);
  }

  return (
    <>
      <DescriptionList>
        <DescriptionList.Item
          label="Security Deposit"
          value={formatCents(currentAmount)}
          subTitle={<Link onPress={openModal}>What is this for?</Link>}
        />
      </DescriptionList>
      <SecurityDepositModal
        setModalClosed={closeModal}
        isModalOpen={isModalOpen}
      />
    </>
  );
};

export default SecurityDepositDotItem;
