import {
  SelectableList,
  SelectableListItem,
} from '@missionlane/react-shared-ui-library';
import { OTPFactor } from '../types';

interface Props {
  selected?: OTPFactor;
  onChange: (option: OTPFactor) => void;
  disabled?: boolean;
}

const SendCodeOptions = ({ selected, onChange, disabled }: Props) => {
  return (
    <div>
      <strong>How should we send your code?</strong>
      <SelectableList onChange={onChange} selected={selected}>
        <SelectableListItem id="sms" disabled={disabled}>
          <span>Text my phone</span>
        </SelectableListItem>
        <SelectableListItem id="call" disabled={disabled}>
          <span>Call my phone</span>
        </SelectableListItem>
      </SelectableList>
    </div>
  );
};

export default SendCodeOptions;
