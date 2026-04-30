import { Kard, KardBody } from '@missionlane/react-shared-ui-library';
import KardHeading from 'components/Kard/KardHeading';
import KardCopy from 'components/Kard/KardCopy';
import throwingMoney from 'assets/throwingMoney.svg';
import { FundingAccounts_fundingAccounts } from 'queries/types/FundingAccounts';
import PlaidContainer from 'components/Plaid/PlaidContainer';
import { useHistory } from 'react-router-dom';
import { List, ListItem } from '@missionlane/compass-ui';

interface Props {
  fundingAccounts: FundingAccounts_fundingAccounts[];
}

export const getContent = (
  fundingAccounts: FundingAccounts_fundingAccounts[],
) => {
  if (fundingAccounts.length) {
    return {
      heading: `Success! You've got a payment method on file.`,
      description: `We'll store your account info for safe and easy payments.`,
      showAddOptions: false,
    };
  }

  return {
    heading: 'Add a Payment Method',
    description: `While you wait, link the bank account you'll use to make future payments.`,
    showAddOptions: true,
  };
};

const OnBoardingAccount = ({ fundingAccounts }: Props) => {
  const content = getContent(fundingAccounts);
  const history = useHistory();

  function navigateToAddAccount() {
    history.push({
      pathname: '/add-bank-account',
      state: {
        referrer: location.pathname,
      },
    });
  }

  function handleChange(id: string, openPlaidModal: () => void) {
    switch (id) {
      case 'plaidAccount':
        openPlaidModal();
        break;
      case 'bankAccount':
        navigateToAddAccount();
        break;
      default:
        break;
    }
  }
  return (
    <PlaidContainer>
      {(openPlaidModal) => (
        <Kard id="onboarding-add-account" className="relative mb5">
          <KardBody>
            <div className="flex">
              <KardHeading className="w-70 w-70 mv4 mv3-ns">
                {content.heading}
              </KardHeading>
              <img
                className="absolute right-0 top-1 w-15"
                src={throwingMoney}
                alt="autopay"
              />
            </div>
            <KardCopy>
              <p className="mb4">{content.description}</p>
              {content.showAddOptions && (
                <List
                  variant="selectable"
                  onChange={(id) => handleChange(id, openPlaidModal)}
                >
                  <ListItem
                    id="plaidAccount"
                    label="Fast Add"
                    description="Connect your account through Plaid in just a few steps."
                    iconProps={{
                      icon: 'dollarSign',
                      iconColor: 'blue',
                      rightIcon: 'forward',
                      rightIconColor: 'blue',
                    }}
                  />
                  <ListItem
                    id="bankAccount"
                    label="Manual Add"
                    description="Connect your account with routing and account numbers"
                    iconProps={{
                      icon: 'dollarSign',
                      iconColor: 'blue',
                      rightIcon: 'forward',
                      rightIconColor: 'blue',
                    }}
                  />
                </List>
              )}
            </KardCopy>
          </KardBody>
        </Kard>
      )}
    </PlaidContainer>
  );
};
export default OnBoardingAccount;
