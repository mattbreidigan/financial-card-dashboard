import { MockedProvider } from '@apollo/client/testing';
import ActivationForm from '../ActivationForm';
import { render } from '@testing-library/react';

describe('<ActivationForm />', () => {
  it('should have sane defaults', async () => {
    const { asFragment } = render(
      <MockedProvider mocks={[]} addTypename={false}>
        <ActivationForm />
      </MockedProvider>,
    );
    expect(asFragment()).toMatchSnapshot();
  });
});
