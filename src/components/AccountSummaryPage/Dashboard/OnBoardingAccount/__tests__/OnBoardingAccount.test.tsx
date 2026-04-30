import { render, fireEvent } from '@testing-library/react';
import OnBoardingAccount, { getContent } from '../OnBoardingAccount';
import { FundingAccountFields } from 'queries/types/FundingAccountFields';
import { MockedProvider } from '@apollo/client/testing';
import { MemoryRouter } from 'react-router-dom-v5-compat';

const renderOnboardingAccountComponent = (
  fundingAccounts: FundingAccountFields[] = [],
) =>
  render(
    <MockedProvider>
      <MemoryRouter>
        <OnBoardingAccount fundingAccounts={fundingAccounts} />
      </MemoryRouter>
    </MockedProvider>,
  );

const fundingAccounts = [
  {
    id: 1,
    numberLast4: '3342',
    bankName: 'Bank of America',
    isDefault: false,
  },
  {
    id: 2,
    numberLast4: '3421',
    bankName: 'Bank of America',
    isDefault: true,
  },
] as FundingAccountFields[];

const mockHistoryPush = jest.fn();

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useHistory: () => ({
    push: mockHistoryPush,
  }),
}));

describe('OnBoardingAccount', () => {
  describe('when a customer does not have any funding accounts', () => {
    it('should render add account options and content', async () => {
      const content = getContent([]);

      const { findByText, findByAltText } = renderOnboardingAccountComponent();

      expect(await findByText(content.heading)).toBeInTheDocument();
      expect(await findByText(content.description)).toBeInTheDocument();
      expect(await findByText('Fast Add')).toBeInTheDocument();
      expect(await findByText('Manual Add')).toBeInTheDocument();
      expect(await findByAltText('autopay')).toBeInTheDocument();
    });

    it('should navigate to the add bank account page', async () => {
      const { findByText } = renderOnboardingAccountComponent();

      const link = await findByText('Manual Add');
      fireEvent.click(link);

      expect(mockHistoryPush).toHaveBeenCalledTimes(1);
      expect(mockHistoryPush).toHaveBeenCalledWith({
        pathname: '/add-bank-account',
        state: {
          referrer: '/',
        },
      });
    });
  });

  describe('when a customer has existing funding accounts', () => {
    it('should render funding account exists content', async () => {
      const content = getContent(fundingAccounts);

      const { findByText, getByText, findByAltText } =
        renderOnboardingAccountComponent(fundingAccounts);

      expect(await findByText(content.heading)).toBeInTheDocument();
      expect(await findByText(content.description)).toBeInTheDocument();
      expect(await findByAltText('autopay')).toBeInTheDocument();
      expect(() => getByText('Link with Plaid')).toThrow();
      expect(() => getByText('Add manually')).toThrow();
    });
  });
});
