import { render } from '@testing-library/react';
import AutoPayAmount from 'components/Autopay/AutoPayAmount';

describe('<AutoPayAmount />', () => {
  it('should render', () => {
    const { asFragment } = render(
      <AutoPayAmount
        onAmountChange={() => {}}
        onPaymentTypeChange={() => {}}
      />,
    );
    expect(asFragment()).toMatchSnapshot();
  });

  it('should render warning when fixed amount is chosen', () => {
    const { asFragment } = render(
      <AutoPayAmount
        selected="MONTHLY_FIXED"
        onAmountChange={() => {}}
        onPaymentTypeChange={() => {}}
      />,
    );

    expect(asFragment()).toMatchSnapshot();
  });
});
