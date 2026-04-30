import { useFlags } from 'launchdarkly-react-client-sdk';
import { render, screen } from '@testing-library/react';
import ModifyPinFeature from '../ModifyPinFeature';

const MODIFY_PIN_PAGE_MOCK = 'Modify PIN Page Mock';

jest.mock('launchdarkly-react-client-sdk', () => ({
  useFlags: jest.fn(),
}));
jest.mock(
  'components/App/PageWrapper',
  () =>
    function PageWrapperMock({ children }: { children: React.ReactNode }) {
      return <div>{children}</div>;
    },
);

jest.mock(
  '../ModifyPINPage',
  () =>
    function ModifyPinPageMock() {
      return <span>{MODIFY_PIN_PAGE_MOCK}</span>;
    },
);

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useLocation: jest.fn().mockReturnValue({}),
}));

const mockUseFlags = useFlags as jest.Mock;

describe('Modify PIN feature', () => {
  test('if showModifyPin flag is false, service error is displayed', () => {
    mockUseFlags.mockImplementation(() => ({
      showModifyPin: false,
    }));

    render(<ModifyPinFeature />);

    expect(screen.getByText("It's not you. It's us.")).toBeInTheDocument();
  });

  test('if showModifyPin flag is true, Modify PIN feature is displayed', async () => {
    mockUseFlags.mockImplementation(() => ({
      showModifyPin: true,
    }));

    render(<ModifyPinFeature />);

    expect(screen.getByText(MODIFY_PIN_PAGE_MOCK)).toBeInTheDocument();
  });
});
