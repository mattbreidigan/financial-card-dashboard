import { render } from '@testing-library/react';
import {
  ReplacementMailedContent,
  ReplacementDelayedContent,
  ReplacementReturnedContent,
} from '../ReplacementCardModalContent';
import { BrowserRouter } from 'react-router-dom';

jest.mock('components/General/CustomerAddress', () => 'CustomerAddress');

describe('<ReplacementMailedContent />', () => {
  it('should render ReplacementMailedContent', () => {
    const { asFragment } = render(
      <BrowserRouter>
        <ReplacementMailedContent onActivateClicked={() => {}} />
      </BrowserRouter>,
    );
    expect(asFragment()).toMatchSnapshot();
  });
});

describe('<ReplacementDelayedContent />', () => {
  it('should render ReplacementDelayedContent', () => {
    const { asFragment } = render(
      <BrowserRouter>
        <ReplacementDelayedContent
          isChargedOff={false}
          onActivateClicked={() => {}}
        />
      </BrowserRouter>,
    );
    expect(asFragment()).toMatchSnapshot();
  });
});

describe('<ReplacementReturnedContent />', () => {
  it('should render ReplacementReturnedContent', () => {
    const { asFragment } = render(
      <ReplacementReturnedContent isChargedOff={false} />,
    );
    expect(asFragment()).toMatchSnapshot();
  });
});
