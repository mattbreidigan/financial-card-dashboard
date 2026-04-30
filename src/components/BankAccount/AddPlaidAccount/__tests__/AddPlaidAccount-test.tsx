import { MockedProvider } from '@apollo/client/testing';
import { render } from '@testing-library/react';
import AddPlaidAccount from '../AddPlaidAccount';

describe('<AddPlaidAccount />', () => {
  test('renders correctly', () => {
    const { asFragment } = render(
      <MockedProvider>
        <AddPlaidAccount />
      </MockedProvider>,
    );
    expect(asFragment()).toMatchSnapshot();
  });
});
