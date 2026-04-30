import { render, screen } from '@testing-library/react';
import { useFlags } from 'launchdarkly-react-client-sdk';
import FinancialInformation from '../FinancialInformation';

let mockSearch: string;
let mockState: Record<string, any>;

jest.mock('react-router-dom', () => ({
  Link: () => 'Link',
  useLocation: () => ({
    search: mockSearch,
    state: mockState,
  }),
}));

jest.mock('launchdarkly-react-client-sdk', () => ({
  useFlags: jest.fn(),
}));

const mockUseFlags = useFlags as jest.Mock;

describe('<FinancialInformation />', () => {
  it('renders financial information header', () => {
    mockUseFlags.mockImplementation(() => ({
      showUpdateIncome: true,
    }));

    const { container } = render(
      <FinancialInformation
        financialInfo={{
          __typename: 'FinancialInfo',
          annualIncome: 0,
          monthlyLiving: 0,
          eligibleForUpdate: false,
        }}
      />,
    );

    expect(screen.queryByText('Link')).not.toBeInTheDocument();
    expect(screen.getByText('Financial information')).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });

  it('renders Annual income label and value', () => {
    mockUseFlags.mockImplementation(() => ({
      showUpdateIncome: true,
    }));

    const { container } = render(
      <FinancialInformation
        financialInfo={{
          __typename: 'FinancialInfo',
          annualIncome: 5000000,
          monthlyLiving: 0,
          eligibleForUpdate: false,
        }}
      />,
    );

    expect(screen.queryByText('Link')).not.toBeInTheDocument();
    expect(screen.getByText('Annual income')).toBeInTheDocument();
    expect(screen.getByText('$5,000,000.00 per year')).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });

  it('renders Monthly living label and value', () => {
    mockUseFlags.mockImplementation(() => ({
      showUpdateIncome: true,
    }));

    const { container } = render(
      <FinancialInformation
        financialInfo={{
          __typename: 'FinancialInfo',
          annualIncome: 0,
          monthlyLiving: 100000,
          eligibleForUpdate: false,
        }}
      />,
    );

    expect(screen.queryByText('Link')).not.toBeInTheDocument();
    expect(
      screen.getByText('Monthly rent or mortgage payment'),
    ).toBeInTheDocument();
    expect(screen.getByText('$100,000.00 per month')).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });

  it('renders the EditLink if eligible for income update', () => {
    mockUseFlags.mockImplementation(() => ({
      showUpdateIncome: true,
    }));

    const { container } = render(
      <FinancialInformation
        financialInfo={{
          __typename: 'FinancialInfo',
          annualIncome: 0,
          monthlyLiving: 100000,
          eligibleForUpdate: true,
        }}
      />,
    );

    expect(screen.queryByText('Link')).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });

  it('does not render the EditLink if not eligible for income update', () => {
    mockUseFlags.mockImplementation(() => ({
      showUpdateIncome: true,
    }));

    const { container } = render(
      <FinancialInformation
        financialInfo={{
          __typename: 'FinancialInfo',
          annualIncome: 0,
          monthlyLiving: 100000,
          eligibleForUpdate: false,
        }}
      />,
    );

    expect(screen.queryByText('Link')).not.toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });

  it('does not render the EditLink if showUpdateIncome flag is off', () => {
    mockUseFlags.mockImplementation(() => ({
      showUpdateIncome: false,
    }));

    const { container } = render(
      <FinancialInformation
        financialInfo={{
          __typename: 'FinancialInfo',
          annualIncome: 0,
          monthlyLiving: 100000,
          eligibleForUpdate: true,
        }}
      />,
    );

    expect(screen.queryByText('Link')).not.toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });

  it('throws a partial error warning if apollo fails to get financialInfo', () => {
    mockUseFlags.mockImplementation(() => ({
      showUpdateIncome: false,
    }));

    const { container } = render(<FinancialInformation financialInfo={null} />);

    expect(
      screen.getByText(
        "Sorry, we're having trouble loading your financial information right now. Please try again later.",
      ),
    ).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });
});
