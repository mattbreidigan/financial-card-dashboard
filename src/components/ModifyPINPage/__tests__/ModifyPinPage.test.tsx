import ModifyPinPage from '../ModifyPINPage';
import { screen, render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom-v5-compat';
import { MockedProvider } from '@apollo/client/testing';

jest.mock(
  '../CashAdvanceText',
  () =>
    function CashAdvanceTextMock() {
      return <>Cash Advance Text Component</>;
    },
);
jest.mock('components/App/PageWrapper');

describe('<ModifyPINPage />', () => {
  test('when success=true, the success component is displayed', async () => {
    render(
      <MemoryRouter
        initialEntries={[
          {
            pathname: '/modify-pin',
            search: '?success=true',
            state: { prevPath: '/modify-pin' },
          },
        ]}
      >
        <MockedProvider>
          <ModifyPinPage />
        </MockedProvider>
      </MemoryRouter>,
    );

    expect(screen.queryByText('Success!')).toBeInTheDocument();
  });
});
