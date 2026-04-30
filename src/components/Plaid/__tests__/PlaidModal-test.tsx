import { fireEvent, render, screen } from '@testing-library/react';
import PlaidModal from '../PlaidModal/PlaidModal';

describe('<PlaidModal />', () => {
  test('renders correctly', () => {
    render(
      <PlaidModal
        isOpen={true}
        loading={false}
        setShowPlaidModal={() => {}}
        launchPlaid={() => {}}
      />,
    );

    const modalComponent = screen.getByTestId('modal-client-id');
    expect(modalComponent).toMatchSnapshot();
  });

  test('clicking Take me to Plaid button launch Plaid Service', () => {
    const launchPlaid = jest.fn();

    render(
      <PlaidModal
        isOpen={true}
        loading={false}
        setShowPlaidModal={() => {}}
        launchPlaid={launchPlaid}
      />,
    );
    const plaidButton = screen.getByRole('button', {
      name: /Take me to Plaid/,
    });
    expect(plaidButton).toBeDefined();

    fireEvent.click(plaidButton);
    expect(launchPlaid).toBeCalledTimes(1);
  });
});
