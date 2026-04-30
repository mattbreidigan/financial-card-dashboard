import ButterBar from '../ButterBar';
import { render, screen } from '@testing-library/react';

describe('<ButterBar />', () => {
  it('Renders a message', () => {
    render(<ButterBar message="Test" />);
    expect(screen.getByText('Test')).toMatchSnapshot();
  });

  it('Renders as `closed` when no message is provided', () => {
    render(<ButterBar />);
    expect(screen.getByRole('img').parentElement).toHaveClass(
      'animate-top-out',
    );
  });

  it('Renders info variant by default', () => {
    render(<ButterBar message="Test" />);
    expect(screen.getByText('Test')).toHaveClass('bg-washed-blue');
  });

  it('Renders success variant', () => {
    render(<ButterBar message="Test" variant="success" />);
    expect(screen.getByText('Test')).toHaveClass('bg-washed-green');
  });

  it('Renders warning variant', () => {
    render(<ButterBar message="Test" variant="warning" />);
    expect(screen.getByText('Test')).toHaveClass('bg-washed-yellow');
  });

  it('Renders error variant', () => {
    render(<ButterBar message="Test" variant="error" />);
    expect(screen.getByText('Test')).toHaveClass('bg-washed-red');
  });
});
