import { render } from '@testing-library/react';
import { RiskAuthProvider, useRiskAuth } from '../RiskAuthProvider';
import { MemoryRouter } from 'react-router-dom';

// Mock useFlags in a way we can change it as needed
jest.mock('launchdarkly-react-client-sdk', () => ({
  useFlags: jest.fn(),
}));
import { useFlags } from 'launchdarkly-react-client-sdk';
const mockUseFlags = useFlags as jest.Mock;

import { useOktaAuth } from '@okta/okta-react';

// Mock useOktaAuth so we can change it as needed
jest.mock('@okta/okta-react', () => ({
  useOktaAuth: jest.fn(),
}));
const mockUseOktaAuth = useOktaAuth as jest.Mock;

const TestComponent = () => {
  const { otpRequest, isAuthenticated } = useRiskAuth();
  return (
    <>
      <div
        data-testid="otpRequest"
        onClick={() =>
          otpRequest({
            factorType: 'sms',
            id: 'oinoin1234',
            phoneNumberLastFour: '1234',
          })
        }
      >
        OTPRequest
      </div>
      <div data-testid="isAuthenticated">{isAuthenticated.toString()}</div>
    </>
  );
};

type SetupArgs = {
  multifactorAuthenticationState: string;
  isAuthenticated: boolean;
  enableRiskService: boolean;
  initialRouterEntries?: string[];
};

describe('RiskAuthProvider', () => {
  const setup = ({
    multifactorAuthenticationState = 'MFA_NOT_REQUIRED',
    isAuthenticated = true,
    enableRiskService = true,
    initialRouterEntries = ['https://www.missionlane.com'],
  }: Partial<SetupArgs> = {}) => {
    mockUseOktaAuth.mockImplementation(() => ({
      oktaAuth: {
        signOut: jest.fn(),
        getOriginalUri: jest.fn(
          () => initialRouterEntries[0].split('https://www.missionlane.com')[1],
        ),
        removeOriginalUri: jest.fn(),
      },
      authState: {
        isAuthenticated,
        idToken: {
          idToken: '1234',
        },
      },
    }));
    mockUseFlags.mockImplementation(() => ({ enableRiskService }));

    const mockRiskAuth = {
      profileUser: jest.fn(),
      evaluateSession: jest.fn().mockReturnValue({
        multifactorAuthenticationState,
      }),
      otpRequest: jest.fn(),
      otpEnter: jest.fn(),
      otpFactors: jest.fn(),
    };

    mockRiskAuth.profileUser.mockImplementation(() => 'user');

    const renderResult = render(
      <MemoryRouter initialEntries={initialRouterEntries}>
        <RiskAuthProvider riskAuth={mockRiskAuth}>
          <TestComponent />
        </RiskAuthProvider>
      </MemoryRouter>,
    );

    return {
      mockRiskAuth,
      ...renderResult,
    };
  };

  describe('isAuthenticated: true', () => {
    it('calls profileUser on load', () => {
      const { mockRiskAuth } = setup({
        isAuthenticated: true,
      });

      expect(mockRiskAuth.profileUser).toHaveBeenCalled();
    });

    it('calls evaluate session on successful oktaAuth', () => {
      const { mockRiskAuth } = setup({
        isAuthenticated: true,
      });

      expect(mockRiskAuth.evaluateSession).toHaveBeenCalled();
    });

    it('calls evaluate session with loginIntention when present', () => {
      const multicardLoginIntention = 'MULTICARD_OFFER_LOGIN';
      const { mockRiskAuth } = setup({
        isAuthenticated: true,
        initialRouterEntries: [
          `https://www.missionlane.com?loginIntention=${multicardLoginIntention}`,
        ],
      });

      expect(mockRiskAuth.evaluateSession).toHaveBeenCalled();
      expect(mockRiskAuth.evaluateSession).toHaveBeenCalledWith(
        'user',
        multicardLoginIntention,
        '1234',
      );
    });
  });
  describe('isAuthenticated: false', () => {
    it('should not call evaluate session', () => {
      const { mockRiskAuth } = setup({
        isAuthenticated: false,
      });

      expect(mockRiskAuth.evaluateSession).not.toHaveBeenCalled();
    });
  });
});
