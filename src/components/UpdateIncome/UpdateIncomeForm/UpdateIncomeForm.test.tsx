import {
  fireEvent,
  render,
  screen,
  waitFor,
  waitForElementToBeRemoved,
} from '@testing-library/react';
import UpdateIncomeForm, { UPDATE_FINANCIAL_INFO } from './UpdateIncomeForm';
import { MockedProvider, MockedResponse } from '@apollo/client/testing';
import { MemoryRouter } from 'react-router-dom';

describe('<UpdateIncomeForm />', () => {
  const mockedValues = { annualIncome: 100000, monthlyLiving: 1000 };
  const mockedRequest = {
    query: UPDATE_FINANCIAL_INFO,
    variables: mockedValues,
  };
  const setUp = (mock: MockedResponse) => {
    return render(
      <MemoryRouter>
        <MockedProvider mocks={[mock]}>
          <UpdateIncomeForm annualIncome={100000} monthlyLiving={1000} />
        </MockedProvider>
        ,
      </MemoryRouter>,
    );
  };

  test('happy path', async () => {
    setUp({
      request: mockedRequest,
      result: {
        data: {
          updateFinancialInfo: {
            ...mockedValues,
            shouldGetCLIPTout: false,
            eligibleForUpdate: true,
          },
        },
      },
    });

    const [incomeTextInput, expenseIncomeTextInput] =
      screen.queryAllByRole('textbox');

    expect(incomeTextInput).toHaveValue('100,000');
    expect(expenseIncomeTextInput).toHaveValue('1,000');

    const button = screen.getByRole('button', { name: /submit/i });
    fireEvent.click(button);

    await waitForElementToBeRemoved(() => screen.queryByText('Submitting...'));
    expect(screen.getByRole('button', { name: /Success!/i })).toBeTruthy();
  });

  test('<UpdateIncomeErrorPanel> appears when query throws an error', async () => {
    setUp({
      request: mockedRequest,
      error: new Error('An error occurred'),
    });

    const button = screen.getByRole('button', { name: /submit/i });
    fireEvent.click(button);

    await waitFor(() => {
      expect(
        screen.getByTestId('update-income-error-panel'),
      ).toBeInTheDocument();
    });
  });
});
