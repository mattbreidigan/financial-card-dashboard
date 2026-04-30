import * as jsUtils from '@missionlane/js-utils';
import TitleBar from '../TitleBar';
import { render } from '@testing-library/react';

jest.mock(
  '@missionlane/react-shared-ui-library/lib/components/Icon/PartOfDayIcon',
  () => () => 'PartOfDayIcon',
);

describe('<TitleBar />', () => {
  it('should have sane defaults', () => {
    jest.spyOn(jsUtils, 'partOfDay').mockReturnValue('Morning');

    const { asFragment } = render(
      <TitleBar
        title={{ primaryText: 'Test', secondaryText: 'Secondary text' }}
      />,
    );

    expect(asFragment()).toMatchSnapshot();
  });
});
