import { render, screen } from '@testing-library/react';
import DashboardFeedbackButton from './DashboardFeedbackButton';

describe('<DashboardFeedbackButton />', () => {
  // https://github.com/facebook/react/issues/11538#issuecomment-390386520
  // google translate erases react text node with font tags and react cannot
  // recognize the node when being referenced again
  test('has google attribute and value set to translate="no"', () => {
    render(
      <DashboardFeedbackButton
        actingText="Submitting"
        defaultText="submit"
        isActing={false}
        isSuccess={false}
        sucessText="Success!"
      />,
    );
    const button = screen.getByTestId('dashboard-feedback-button');
    expect(button.getAttribute('translate')).toBe('no');
  });
});
