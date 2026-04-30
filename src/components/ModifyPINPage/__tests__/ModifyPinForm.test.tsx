import { ModifyPINForm } from '../ModifyPINForm';
import {
  render,
  screen,
  waitForElementToBeRemoved,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { rejectionMessage } from '../ModifyPINForm';
import { MemoryRouter } from 'react-router-dom-v5-compat';

jest.mock('../CashAdvanceText');
jest.mock('components/Auth/AccountContext', () => ({
  useAccount: () => ({ accountId: '12345', accountLoading: false }),
}));

describe('<ModifyPINForm />', () => {
  describe('It validates the new PIN', () => {
    test.skip('it shows an error in the New PIN field if the input is 4 sequential digits', async () => {
      render(
        <MemoryRouter>
          <ModifyPINForm />
        </MemoryRouter>,
      );

      expect(
        screen.queryByText(rejectionMessage.invalid),
      ).not.toBeInTheDocument();

      const newPINField = screen.getByLabelText('Enter new 4-digit PIN');
      userEvent.click(newPINField);
      userEvent.type(newPINField, '1234');
      userEvent.tab();

      expect(
        await screen.findByText(rejectionMessage.invalid),
      ).toBeInTheDocument();

      userEvent.click(newPINField);
      userEvent.clear(newPINField);
      userEvent.type(newPINField, '1235');
      userEvent.tab();

      await waitForElementToBeRemoved(() =>
        screen.queryByText(rejectionMessage.invalid),
      );
    });
    test.skip('it shows an error in the New PIN field if the input is 4 repeated digits', async () => {
      render(
        <MemoryRouter>
          <ModifyPINForm />
        </MemoryRouter>,
      );

      expect(
        screen.queryByText(rejectionMessage.invalid),
      ).not.toBeInTheDocument();

      const newPINField = screen.getByLabelText('Enter new 4-digit PIN');
      userEvent.click(newPINField);
      userEvent.type(newPINField, '1111');
      userEvent.tab();

      expect(
        await screen.findByText(rejectionMessage.invalid),
      ).toBeInTheDocument();

      userEvent.click(newPINField);
      userEvent.clear(newPINField);
      userEvent.type(newPINField, '1010');
      userEvent.tab();

      await waitForElementToBeRemoved(() =>
        screen.queryByText(rejectionMessage.invalid),
      );
    });
  });
});
