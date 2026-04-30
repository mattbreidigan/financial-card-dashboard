import SecurityDepositDotItem from './SecurityDepositDotItem/SecurityDepositDotItem';
import { useFlags } from 'launchdarkly-react-client-sdk';

const SecurityDeposit = () => {
  const { showSecuredCard } = useFlags();
  return showSecuredCard && <SecurityDepositDotItem />;
};

export default SecurityDeposit;
