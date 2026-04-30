import { render, screen } from '@testing-library/react';
import LoginContainer from './LoginContainer';

describe('LoginContainer component', () => {
  beforeEach(() => {
    render(
      <LoginContainer>
        <div />
      </LoginContainer>,
    );
  });

  test('LoginContainer renders correctly', () => {
    expect(screen.getByText('Log in to your account')).toBeInTheDocument();
    expect(
      screen.getByText(
        'Your Mission Lane account is just a few clicks away. Log in below:',
      ),
    ).toBeInTheDocument();
  });

  test('document has correct title', () => {
    expect(document.title).toEqual('Log in to Mission Lane');
  });
});
