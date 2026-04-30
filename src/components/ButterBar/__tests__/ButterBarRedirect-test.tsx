import { render, screen } from '@testing-library/react';
import { act } from 'react-dom/test-utils';
import { MemoryRouter, Router } from 'react-router-dom';
import ButterBarRedirect from '../ButterBarRedirect';
import { createMemoryHistory } from 'history';
import userEvent from '@testing-library/user-event';

interface Props {
  redirect: () => void;
}

const View = () => (
  <MemoryRouter>
    <ButterBarRedirect redirectPath="/foobar">
      {({ redirect }: Props) => <button onClick={redirect} />}
    </ButterBarRedirect>
  </MemoryRouter>
);

describe('<ButterBarRedirect />', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  it('renders children', () => {
    render(<View />);
    expect(screen.queryByRole('button')).toBeInTheDocument();
  });

  it('Renders redirect after the timeBeforeRedirect passes', async () => {
    const history = createMemoryHistory();

    render(
      <Router history={history}>
        <ButterBarRedirect redirectPath="/foobar">
          {({ redirect }: Props) => <button onClick={redirect} />}
        </ButterBarRedirect>
      </Router>,
    );

    const button = screen.queryByRole('button');
    expect(button).toBeInTheDocument();

    userEvent.click(button!);

    // Still here
    expect(button).toBeInTheDocument();

    act(() => {
      jest.advanceTimersByTime(1500 + 1);
    });

    // not here anymore
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(history.location.pathname).toBe('/foobar');
  });
});
