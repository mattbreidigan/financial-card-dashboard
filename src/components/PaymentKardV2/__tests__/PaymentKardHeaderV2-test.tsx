import PaymentKardHeaderV2 from '../PaymentKardHeaderV2';
import { render, screen } from '@testing-library/react';

describe('<PaymentKardHeaderV2 />', () => {
  it('Should render PaymentKardHeaderV2 with no miminum', async () => {
    const { container } = render(
      <PaymentKardHeaderV2
        isPastDue={false}
        minimumDue={0}
        pastDueBalance={0}
      />,
    );
    expect(screen.getAllByText('No minimum payment due')).toHaveLength(2);
    expect(container).toMatchSnapshot();
  });

  it('Should render PaymentKardHeaderV2 with minimum', async () => {
    const { container } = render(
      <PaymentKardHeaderV2
        isPastDue={false}
        minimumDue={1050}
        pastDueBalance={0}
      />,
    );
    expect(screen.getAllByText('$10.50 Minimum')).toHaveLength(2);
    expect(container).toMatchSnapshot();
  });

  it('Should render PaymentKardHeaderV2 with Past due', async () => {
    const { container } = render(
      <PaymentKardHeaderV2
        isPastDue={true}
        minimumDue={1050}
        pastDueBalance={2500}
      />,
    );
    expect(screen.getAllByText('You are $25.00 Past Due')).toBeDefined();
    expect(container).toMatchSnapshot();
  });
});
