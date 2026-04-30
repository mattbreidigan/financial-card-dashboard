import { MockedProvider } from '@apollo/client/testing';
import { render } from '@testing-library/react';
import AddPlaidAccountV2 from '../AddPlaidAccountV2';

describe('<AddPlaidAccount />', () => {
  test('renders correctly', () => {
    const { asFragment } = render(
      <MockedProvider>
        <AddPlaidAccountV2 />
      </MockedProvider>,
    );
    expect(asFragment()).toMatchSnapshot();
  });
});
