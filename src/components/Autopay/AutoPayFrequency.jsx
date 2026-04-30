import React from 'react';
import PropTypes from 'prop-types';
import {
  SelectableList,
  SelectableListItem,
  SelectableListSection,
} from '@missionlane/react-shared-ui-library';

const AutoPayFrequency = ({ className, onChange, selected }) => {
  const handleChange = (id) => {
    if (id === selected) {
      return;
    }
    onChange(id);
  };

  return (
    <div className={className}>
      <SelectableList onChange={handleChange} selected={selected}>
        <SelectableListItem id="MONTHLY">
          <SelectableListSection title="Every month" />
        </SelectableListItem>

        <SelectableListItem id="BIWEEKLY">
          <SelectableListSection title="Every two weeks" />
        </SelectableListItem>

        <SelectableListItem id="WEEKLY">
          <SelectableListSection title="Every week" />
        </SelectableListItem>
      </SelectableList>
    </div>
  );
};

AutoPayFrequency.defaultProps = {
  className: '',
  selected: null,
};

AutoPayFrequency.propTypes = {
  className: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  selected: PropTypes.string,
};

export default AutoPayFrequency;
