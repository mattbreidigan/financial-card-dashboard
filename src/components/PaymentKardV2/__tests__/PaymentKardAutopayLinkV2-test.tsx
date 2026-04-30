import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Router } from 'react-router-dom';
import { BrowserRouter } from 'react-router-dom-v5-compat';
import PaymentKardAutopayLinkV2 from '../PaymentKardAutopayLinkV2';

const trackingProperties = { testTrackProperties: 123 };

const mockedUsedNavigate = jest.fn();
const mockHistoryPush = jest.fn();

jest.mock('react-router-dom', () => ({
  ...(jest.requireActual('react-router-dom') as any),
  useNavigate: () => mockedUsedNavigate,
}));

describe('<PaymentKardAutopayLinkV2>', () => {
  it('Autopay enabled displays', async () => {
    const { container } = render(
      <BrowserRouter>
        <PaymentKardAutopayLinkV2
          trackingProperties={trackingProperties}
          autopayOn
        />
      </BrowserRouter>,
    );

    expect(screen.getByText('Autopay: On')).toBeInTheDocument();

    expect(container).toMatchSnapshot();
  });

  it('Autopay disabled displays', async () => {
    const { container } = render(
      <BrowserRouter>
        <PaymentKardAutopayLinkV2
          trackingProperties={trackingProperties}
          autopayOn={false}
        />
      </BrowserRouter>,
    );

    expect(screen.getByText('Autopay: Off')).toBeInTheDocument();

    expect(container).toMatchSnapshot();
  });
});
