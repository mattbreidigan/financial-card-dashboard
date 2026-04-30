import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AccountDetailsCardholderInfo from '../AccountDetailsCardholderInfo/AccountDetailsCardholderInfo';
import { AccountSummaryCardholderInfoFragment_contactInfo } from '../types/AccountSummaryCardholderInfoFragment';

const defaultContactInfo = {
  email: 'stephenfry@gmail.com',
  address: {
    street1: '123 main street',
    city: 'San Francisco',
    state: 'CA',
    postalCode: '99999',
  },
  phoneNumber: '12345567',
} as AccountSummaryCardholderInfoFragment_contactInfo;

describe('<AccountDetailsCardholderInfo />', () => {
  it.skip('should have sane defaults', () => {
    const { container } = render(
      <AccountDetailsCardholderInfo contactInfo={defaultContactInfo} />,
    );

    expect(container).toMatchSnapshot();
  });

  // @TODO reenable when address change is available
  it.skip('should show the edit button when change address is accessible', () => {
    const onEditClick = jest.fn();

    const contactInfo = {
      ...defaultContactInfo,
    } as AccountSummaryCardholderInfoFragment_contactInfo;

    render(
      <MemoryRouter>
        <AccountDetailsCardholderInfo contactInfo={contactInfo} />
      </MemoryRouter>,
    );

    const editLink = screen.getByRole('link', { name: /Edit/ });

    expect(editLink).toBeDefined();
    expect(editLink).toHaveProperty('href', 'http://localhost/change-address');
    fireEvent.click(editLink);
    expect(onEditClick).toHaveBeenCalledTimes(1);
  });
});
