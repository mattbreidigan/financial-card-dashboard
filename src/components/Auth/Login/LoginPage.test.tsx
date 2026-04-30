import React from 'react';
import LoginPage from './LoginPage';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';

const renderLoginPage = () => {
  render(
    <MemoryRouter>
      <LoginPage onSuccess={jest.fn()} />
    </MemoryRouter>,
  );
};

describe('LoginPage', () => {
  describe('email input', () => {
    const emailErrorMessage =
      'Enter your email in the correct format (like youremail@domain.com).';

    test('starts empty', () => {
      renderLoginPage();
      expect(screen.getByLabelText('Email')).toHaveValue('');
    });

    test('is focused by default', () => {
      renderLoginPage();
      expect(screen.getByLabelText('Email')).toHaveFocus();
    });

    test('does not show error message', () => {
      renderLoginPage();
      expect(
        screen.queryByText('This field is required.'),
      ).not.toBeInTheDocument();
    });

    test('does show required error message if blurred without input', async () => {
      renderLoginPage();
      await act(() => {
        userEvent.tab();
      });
      expect(
        await screen.findByText('This field is required.'),
      ).toBeInTheDocument();
    });

    test('invalid email shows format error message', async () => {
      renderLoginPage();
      await act(() => {
        userEvent.type(screen.getByLabelText('Email'), 'some_email@google');
      });
      expect(await screen.findByLabelText('Email')).toHaveValue(
        'some_email@google',
      );
      expect(await screen.findByText(emailErrorMessage)).toBeInTheDocument();
    });

    test('invalid email with space shows space error message', async () => {
      renderLoginPage();
      await act(() => {
        userEvent.type(screen.getByLabelText('Email'), 'foo bar');
      });
      expect(await screen.findByLabelText('Email')).toHaveValue('foo bar');
      expect(
        await screen.findByText('Enter your email without spaces'),
      ).toBeInTheDocument();
    });

    test('valid email does not show error', async () => {
      renderLoginPage();
      await act(() => {
        userEvent.type(screen.getByLabelText('Email'), 'beautiful@email.com');
      });
      expect(await screen.findByLabelText('Email')).toHaveValue(
        'beautiful@email.com',
      );
      expect(screen.queryByText(emailErrorMessage)).not.toBeInTheDocument();
    });
  });

  describe('password input', () => {
    const passwordErrorMessage = 'This field is required.';

    test('starts empty', () => {
      renderLoginPage();
      expect(screen.getByLabelText('Password')).toHaveValue('');
    });

    test('is not focused by default', () => {
      renderLoginPage();
      expect(screen.getByLabelText('Password')).not.toHaveFocus();
    });

    test('does not show error message', () => {
      renderLoginPage();
      expect(screen.queryByText(passwordErrorMessage)).not.toBeInTheDocument();
    });

    test('is securedText', async () => {
      renderLoginPage();
      await act(() => {
        userEvent.click(screen.getByLabelText('Password'));
        userEvent.type(screen.getByLabelText('Password'), 'Password123!');
      });
      expect(screen.queryByText('Password123!')).toBeNull();
      expect(await screen.findByLabelText('Password')).toHaveAttribute(
        'type',
        'password',
      );
    });

    test('displays Show button', () => {
      renderLoginPage();
      expect(screen.getByRole('button', { name: 'Show' })).toBeInTheDocument();
    });

    test('if Show button is clicked, input changes to text and displays Hide', async () => {
      renderLoginPage();
      await act(() => {
        userEvent.click(screen.getByLabelText('Password'));
        userEvent.type(screen.getByLabelText('Password'), 'Password123!');
        userEvent.click(screen.getByRole('button', { name: 'Show' }));
      });
      expect(
        await screen.queryByRole('button', { name: 'Show' }),
      ).not.toBeInTheDocument();
      expect(
        await screen.findByRole('button', { name: 'Hide' }),
      ).toBeInTheDocument();
      expect(await screen.findByLabelText('Password')).toHaveAttribute(
        'type',
        'text',
      );
    });

    test('does show requred error message if blurred without input', async () => {
      renderLoginPage();
      await act(() => {
        userEvent.type(screen.getByLabelText('Email'), 'beautiful@email.com');
        userEvent.click(screen.getByLabelText('Password'));
        userEvent.tab();
      });
      expect(
        await screen.findByText('This field is required.'),
      ).toBeInTheDocument();
    });

    test('does not show error message on password input', async () => {
      renderLoginPage();
      await act(() => {
        userEvent.type(screen.getByLabelText('Email'), 'beautiful@email.com');
        userEvent.click(screen.getByLabelText('Password'));
        userEvent.type(screen.getByLabelText('Password'), 'pass');
        userEvent.tab();
      });
      expect(
        await screen.queryByText('This field is required.'),
      ).not.toBeInTheDocument();
    });
  });
});
