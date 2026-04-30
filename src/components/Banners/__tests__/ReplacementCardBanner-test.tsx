import ReplacementCardBanner, {
  REPLACEMENT_CARD_BANNER_QUERY,
} from '../AuthenticatedBanners/ReplacementCardBanner';
import { IssuanceState, IssuanceType } from '../../../graphql/globalTypes';
import { MockedProvider } from '@apollo/client/testing';
import { render, screen, act, fireEvent } from '@testing-library/react';

const accountId = '12345';

jest.mock('components/Auth/AccountContext', () => ({
  useAccount: () => ({ accountId, accountLoading: false }),
}));

const mockRequest = {
  query: REPLACEMENT_CARD_BANNER_QUERY,
  variables: {
    accountId,
  },
};

const basicAccount = {
  id: accountId,
  statuses: {
    hasAppFraud: false,
  },
  cardDetails: {
    issuanceState: IssuanceState.MAILED,
    issuanceType: IssuanceType.REPLACEMENT,
  },
};

const mockNoIssuanceState = {
  request: mockRequest,
  result: {
    data: {
      account: {
        ...basicAccount,
        cardDetails: {
          issuanceState: null,
          issuanceType: IssuanceType.REPLACEMENT,
        },
      },
    },
  },
};

const mockActivated = {
  request: mockRequest,
  result: {
    data: {
      account: {
        ...basicAccount,
        cardDetails: {
          issuanceState: IssuanceState.ACTIVATED,
          issuanceType: IssuanceType.REPLACEMENT,
        },
      },
    },
  },
};

const mockPremailed = {
  request: mockRequest,
  result: {
    data: {
      account: {
        ...basicAccount,
        cardDetails: {
          issuanceState: IssuanceState.PRE_MAILED,
          issuanceType: IssuanceType.REPLACEMENT,
        },
      },
    },
  },
};

const mockMailed = {
  request: mockRequest,
  result: {
    data: {
      account: basicAccount,
    },
  },
};

const mockDelayed = {
  request: mockRequest,
  result: {
    data: {
      account: {
        ...basicAccount,
        cardDetails: {
          issuanceState: IssuanceState.DELAYED,
          issuanceType: IssuanceType.REPLACEMENT,
        },
      },
    },
  },
};

const mockReturned = {
  request: mockRequest,
  result: {
    data: {
      account: {
        ...basicAccount,
        cardDetails: {
          issuanceState: IssuanceState.RETURNED,
          issuanceType: IssuanceType.REPLACEMENT,
        },
      },
    },
  },
};

const mockFraud = {
  request: mockRequest,
  result: {
    data: {
      account: {
        ...basicAccount,
        statuses: {
          hasAppFraud: true,
        },
      },
    },
  },
};

describe('<ReplacementCardBanner />', () => {
  it('should render nothing with no issuanceState', async () => {
    const { container } = render(
      <MockedProvider mocks={[mockNoIssuanceState]} addTypename={false}>
        <ReplacementCardBanner />
      </MockedProvider>,
    );

    await act(async () => await new Promise((res) => setTimeout(res, 10)));

    expect(screen.queryByRole('button')).toBeNull();
    expect(container).toMatchSnapshot();
  });

  it('should render nothing if activated', async () => {
    const { container } = render(
      <MockedProvider mocks={[mockActivated]} addTypename={false}>
        <ReplacementCardBanner />
      </MockedProvider>,
    );

    await act(async () => await new Promise((res) => setTimeout(res, 10)));

    expect(screen.queryByRole('button')).toBeNull();
    expect(container).toMatchSnapshot();
  });

  it('should render if pre-mailed', async () => {
    const { container } = render(
      <MockedProvider mocks={[mockPremailed]} addTypename={false}>
        <ReplacementCardBanner />
      </MockedProvider>,
    );

    const modalLink = await screen.findByRole('button', {
      name: /Activate your new card/,
    });

    expect(modalLink).toBeDefined();
    expect(container).toMatchSnapshot();
  });

  it('should render if mailed', async () => {
    const { container } = render(
      <MockedProvider mocks={[mockMailed]} addTypename={false}>
        <ReplacementCardBanner />
      </MockedProvider>,
    );

    const modalLink = await screen.findByRole('button', {
      name: /Activate your new card/,
    });

    expect(modalLink).toBeDefined();
    expect(container).toMatchSnapshot();
  });

  it('should render if delayed', async () => {
    const { container } = render(
      <MockedProvider mocks={[mockDelayed]} addTypename={false}>
        <ReplacementCardBanner />
      </MockedProvider>,
    );

    const modalLink = await screen.findByRole('button', {
      name: /Activate your new card/,
    });

    expect(modalLink).toBeDefined();
    expect(container).toMatchSnapshot();
  });

  it('should render if returned', async () => {
    const { container } = render(
      <MockedProvider mocks={[mockReturned]} addTypename={false}>
        <ReplacementCardBanner />
      </MockedProvider>,
    );

    const modalLink = await screen.findByRole('button', {
      name: /We couldn't deliver your card/,
    });

    expect(modalLink).toBeDefined();
    expect(container).toMatchSnapshot();
  });

  it('should not render if account is marked for fraud', async () => {
    const { container } = render(
      <MockedProvider mocks={[mockFraud]} addTypename={false}>
        <ReplacementCardBanner />
      </MockedProvider>,
    );

    await act(async () => await new Promise((res) => setTimeout(res, 10)));

    expect(screen.queryByRole('button')).toBeNull();
    expect(container).toMatchSnapshot();
  });

  // @todo figure out how to test modal content
  it.skip('modal is opened when clicking the content', async () => {
    const { container } = render(
      <MockedProvider mocks={[mockReturned]} addTypename={false}>
        <ReplacementCardBanner />
      </MockedProvider>,
    );

    const modalLink = await screen.findByRole('button', {
      name: /We couldn't deliver your card/,
    });

    expect(modalLink).toBeDefined();
    // open the modal
    fireEvent.click(modalLink);

    const modal = await screen.findByRole('dialog');
    expect(modal).toBeDefined();
    expect(container).toMatchSnapshot();
  });
});
