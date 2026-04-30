import {
  render,
  screen,
  waitForElementToBeRemoved,
} from '@testing-library/react';

import OnboardingAutoPayKard, { ONBOARDING_AUTOPAY_QUERY } from '../index';
import { OnboardingAutoPayQuery_account } from '../types/OnboardingAutoPayQuery';
import { GET_CUSTOMER_ID_QUERY } from 'components/BankAccount/queries';
import { MockedProvider } from '@apollo/client/testing';

jest.mock('components/General/TrackingLink', () => 'TrackingLink');
jest.mock('components/General/NextLink', () => 'NextLink');
jest.mock('components/Auth/AccountContext', () => ({
  useAccount: () => ({ accountId: '12345' }),
}));

const waitForQueryToFinish = async () => {
  await waitForElementToBeRemoved(screen.getByText(/Loading.../));
};

const mockCustomerIdQuery = {
  request: {
    query: GET_CUSTOMER_ID_QUERY,
  },
  result: {
    data: {
      customer: {
        id: '1234',
      },
    },
  },
};

const setup = (
  onboardingAutoPayOverrides: Partial<OnboardingAutoPayQuery_account> = {},
) => {
  const mockOnboardingAutoPayQuery = {
    request: {
      query: ONBOARDING_AUTOPAY_QUERY,
      variables: {
        accountId: '12345',
      },
    },
    result: {
      data: {
        account: {
          statuses: {
            isPaymentPlanEligible: false,
          },
          autopay: [
            {
              id: '4ba4b897-735c-48e7-a17d-0a0508f83c53',
              amount: 0,
              enrolledDate: null,
              paymentType: 'MONTHLY_STATEMENT_BALANCE',
              dayOfMonth: 9,
              eftaUrl:
                'https://storage.googleapis.com/missionlane-staging-payment-authorizations/10000003271/61c3f0de-0ed3-45cd-8487-6929395d834c?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=payments-auth%40payments-staging-pxup.iam.gserviceaccount.com%2F20211022%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20211022T153422Z&X-Goog-Expires=600&X-Goog-SignedHeaders=host&X-Goog-Signature=3bf8a83f039ed9d76cc96bf39863cb76f0760c382d31a71b8c14cc200e234b50a771f777ef9888f63b3c47fbb932202b50259d5139f3f12c58b91cc6b3d17af70893d941ab7c558ac09a097b00ada1665e7625a20488b143f25f449aa53ceb36d246a701919f915652169722ee21b3814afbc6acb88fc2504977a647eeab0c7469b33403e09deaa2bdb1b06d309aaffb77e408b7e403148e94c4c3d1478f645bbfb572614cb71610e520c14527f1377ee3b2cc4f2ba57d40c1a173d6973408f17c51cb292cfb8747b4141f9c1d980f7dccccb7310353ebb687c786c40277716e7323907c5030ee185afa28a9e15cd54e40cb36913e401b972c71ebf056cded5b',
              fundingAccount: {
                id: 4000000001,
                bankName: 'STRIPE TEST BANK',
                numberLast4: '6789',
              },
            },
          ],
          ...onboardingAutoPayOverrides,
        },
      },
    },
  };

  return render(
    <MockedProvider
      mocks={[mockCustomerIdQuery, mockOnboardingAutoPayQuery]}
      addTypename={false}
    >
      <OnboardingAutoPayKard />
    </MockedProvider>,
  );
};

describe('<OnboardingAutoPayKard />', () => {
  it('should render nothing when isPaymentPlanEligible is true', async () => {
    const { container } = setup({
      statuses: {
        __typename: 'AccountStatuses',
        isPaymentPlanEligible: true,
      },
    });
    await waitForQueryToFinish();
    expect(container).toMatchSnapshot();
    expect(container).toBeEmptyDOMElement();
  });

  it('should render the setup container when no autopay', async () => {
    const { container } = setup({
      statuses: {
        __typename: 'AccountStatuses',
        isPaymentPlanEligible: false,
      },
      autopay: [],
    });
    await waitForQueryToFinish();
    expect(container).toMatchSnapshot();
    expect(screen.getByText(/Set up Autopay/)).toBeTruthy();
  });

  it('should render the manage container when there is a autopay', async () => {
    const { container } = setup();
    await waitForQueryToFinish();
    expect(container).toMatchSnapshot();
    expect(screen.getByText(/Manage Autopay/)).toBeTruthy();
  });
});
