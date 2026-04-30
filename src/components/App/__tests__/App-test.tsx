import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import { MockedProvider } from '@apollo/client/testing';
import * as jsUtils from '@missionlane/js-utils';
import { ReactChildren } from 'react';

jest.mock(
  '@missionlane/react-shared-ui-library/lib/components/Icon/PartOfDayIcon',
  () => 'i className="far fa-sun light-ink"',
  require('jest-canvas-mock'),
);

jest.mock('../../RUM', () => {
  return {
    __esModule: true,
    RUM: ({ children }: { children: ReactChildren }) => children,
  };
});

describe('<App />', () => {
  it.skip('should render without crashing', () => {
    jest.spyOn(jsUtils, 'partOfDay').mockReturnValue('Afternoon');

    const { asFragment } = render(
      <MockedProvider>
        <MemoryRouter>
          <App />
        </MemoryRouter>
      </MockedProvider>,
    );

    expect(asFragment).toMatchSnapshot();
  });
});
