import { render, screen } from '@testing-library/react';
import CardholderInformation from '../CardholderInformation';
import { GetMyProfileInfo_customer_contactInfo } from '../types/GetMyProfileInfo';

const address: GetMyProfileInfo_customer_contactInfo['address'] = {
  __typename: 'Address',
  street1: 'street1',
  street2: 'street2',
  postalCode: '123456',
  city: 'Test',
  state: 'Ts',
};

describe('<CardholderInformation />', () => {
  it('Renders', async () => {
    const { container } = render(
      <CardholderInformation
        email="test@example.com"
        phoneNumber="(804) 123 - 4567"
        address={address}
      />,
    );

    expect(screen.queryByText('Cardholder information')).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });

  it('Renders email', async () => {
    const { container } = render(
      <CardholderInformation
        email="test@example.com"
        phoneNumber="(804) 123 - 4567"
        address={address}
      />,
    );

    expect(screen.queryByText('test@example.com')).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });

  it('Renders phone number', async () => {
    const { container } = render(
      <CardholderInformation
        email="test@example.com"
        phoneNumber="(804) 123 - 4567"
        address={address}
      />,
    );

    expect(screen.queryByText('(804) 123 - 4567')).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });

  it('Renders address', async () => {
    const { container } = render(
      <CardholderInformation
        email="test@example.com"
        phoneNumber="(804) 123 - 4567"
        address={address}
      />,
    );

    expect(
      screen.queryByText('Street1 Street2 Test, Ts 123456'),
    ).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });
});
