import { render, screen } from '@testing-library/react';
import ForgotPassword from './ForgotPassword';
import { MemoryRouter } from 'react-router-dom';

// stubbed test
// NOTE: Some of the tests will include checking for a className of "o-40".
// This is from the "@missionlane/shared-ui-library," as it's the only way
// to test if a SelectableListItem is disabled or not.
describe('<ForgotPassword />', () => {
  it('should have an email input', () => {
    render(
      <MemoryRouter>
        <ForgotPassword
          onSuccess={() => null}
          onCancel={() => null}
          tokenError={false}
        />
      </MemoryRouter>,
    );
    expect(screen.getByRole('textbox')).toBeDefined();
    expect(screen.getByRole('textbox')).toBeEnabled();
  });

  it('should have a "text my phone" button', () => {
    render(
      <MemoryRouter>
        <ForgotPassword
          onSuccess={() => null}
          onCancel={() => null}
          tokenError={false}
        />
      </MemoryRouter>,
    );
    const textMyPhoneBtn = screen.getByRole('button', {
      name: /text my phone/i,
    });
    expect(textMyPhoneBtn).toBeDefined();
    expect(
      textMyPhoneBtn.closest('li')?.classList.contains('o-40'),
    ).toBeFalsy();
  });

  it('should have a "call my phone" button', () => {
    render(
      <MemoryRouter>
        <ForgotPassword
          onSuccess={() => null}
          onCancel={() => null}
          tokenError={false}
        />
      </MemoryRouter>,
    );
    const callMyPhoneBtn = screen.getByRole('button', {
      name: /call my phone/i,
    });

    expect(callMyPhoneBtn).toBeDefined();
    expect(
      callMyPhoneBtn.closest('li')?.classList.contains('o-40'),
    ).toBeFalsy();
  });

  it('should have a "send my code" button', () => {
    render(
      <MemoryRouter>
        <ForgotPassword
          onSuccess={() => null}
          onCancel={() => null}
          tokenError={false}
        />
      </MemoryRouter>,
    );
    const sendMyCodeBtn = screen.getByRole('button', {
      name: /send my code/i,
    });
    expect(sendMyCodeBtn).toBeDefined();
    expect(sendMyCodeBtn).toBeDisabled();
  });

  it('should disable input fields if there is a tokenError', () => {
    render(
      <MemoryRouter>
        <ForgotPassword
          onSuccess={() => null}
          onCancel={() => null}
          tokenError={true}
        />
      </MemoryRouter>,
    );
    const textMyPhoneBtn = screen.getByRole('button', {
      name: /text my phone/i,
    });
    const callMyPhoneBtn = screen.getByRole('button', {
      name: /call my phone/i,
    });
    const sendMyCodeBtn = screen.getByRole('button', {
      name: /send my code/i,
    });
    expect(screen.getByRole('textbox')).toBeDisabled();
    expect(
      textMyPhoneBtn.closest('li')?.classList.contains('o-40'),
    ).toBeTruthy();
    expect(
      callMyPhoneBtn.closest('li')?.classList.contains('o-40'),
    ).toBeTruthy();
    expect(sendMyCodeBtn).toBeDisabled();
  });

  it('should show an error message if there is a tokenError', () => {
    render(
      <MemoryRouter>
        <ForgotPassword
          onSuccess={() => null}
          onCancel={() => null}
          tokenError={true}
        />
      </MemoryRouter>,
    );
    expect(
      screen.getByText(
        /your reset link has expired\. please give us a call at to receive a new link\./i,
      ),
    ).toBeDefined();
  });
});
