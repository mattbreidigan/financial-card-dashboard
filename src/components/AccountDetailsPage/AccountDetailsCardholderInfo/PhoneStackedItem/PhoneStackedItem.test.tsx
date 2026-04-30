import { screen, render } from '@testing-library/react';
import PhoneStackedItem from './PhoneStackedItem';

import { useFlags } from 'launchdarkly-react-client-sdk';

const mockUseFlags = useFlags as jest.Mock;
jest.mock('launchdarkly-react-client-sdk', () => ({
  useFlags: jest.fn(),
}));

jest.mock('./ChangePhoneEditButton/ChangePhoneEditButton');

const TEST_PHONE_NUMBER = '(804) 882 - 1234';
const TestPhoneStackedItem = () => (
  <PhoneStackedItem phoneNumber={TEST_PHONE_NUMBER} />
);

const mockTrueShowChangePhoneFlag = () =>
  mockUseFlags.mockImplementation(() => ({
    showChangePhone: true,
  }));

describe('<PhoneStackedItem/>', () => {
  test('returns null if there is no phoneNumber data', () => {
    mockTrueShowChangePhoneFlag();
    const { container } = render(<PhoneStackedItem phoneNumber={null} />);

    expect(container.firstChild).toBeNull();
  });

  test('displays phoneNumber', () => {
    mockTrueShowChangePhoneFlag();
    render(<TestPhoneStackedItem />);
    expect(screen.getByText(TEST_PHONE_NUMBER)).toBeInTheDocument();
  });

  test('display <ChangePhoneEditButton/> when feature flag is on', () => {
    mockTrueShowChangePhoneFlag();
    render(<TestPhoneStackedItem />);
    expect(screen.getByTestId('MockChangePhoneEditButton')).toBeInTheDocument();
  });

  test('hide <ChangePhoneEditButton/> when feature flag is off', () => {
    mockUseFlags.mockImplementation(() => ({
      showChangePhone: false,
    }));
    render(<TestPhoneStackedItem />);
    expect(
      screen.queryByTestId('MockChangePhoneEditButton'),
    ).not.toBeInTheDocument();
  });
});
