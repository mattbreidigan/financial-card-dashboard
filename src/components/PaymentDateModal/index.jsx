import React from 'react';
import PropTypes from 'prop-types';
import { Errors, Button } from '@missionlane/react-shared-ui-library';
import { getUTC } from '@missionlane/js-utils';
import DatePicker from '../DatePicker';
import Modal from '../General/Modal';
import dayjs from 'dayjs';

class PaymentDateModal extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      errors: [],
      warnings: [],
      selected: null || props.selectedDate,
    };

    this.handleDateChanged = this.handleDateChanged.bind(this);
    this.handleFinish = this.handleFinish.bind(this);
    this.validateWarning = this.validateWarning.bind(this);
  }

  getTitles() {
    const format = 'YYYYMMDD';
    const titles = {};
    titles[dayjs().format(format)] = 'Today';
    if (this.props.printDueDate) {
      titles[getUTC(this.props.printDueDate).format(format)] = 'Due';
    }
    return titles;
  }

  handleDateChanged(timestamp) {
    if (!this.validateSelection(timestamp)) {
      return;
    }

    // see comment above validateWarning for explanation
    this.validateWarning(timestamp);

    this.setState({
      selected: timestamp,
    });
  }

  handleFinish() {
    if (!this.validateFinish()) {
      return;
    }

    // adding the notion of index so this can be used in a map
    if (typeof this.props.index === 'number') {
      this.props.onChange(
        getUTC(this.state.selected * 1000).valueOf(),
        this.props.index,
      );
    } else {
      this.props.onChange(getUTC(this.state.selected * 1000).valueOf());
    }

    this.setState({
      warnings: [],
    });

    this.props.onClose();
  }

  validateFinish() {
    const errors = [];
    if (!this.state.selected) {
      errors.push('You must select a date.');
    }

    this.setState({ errors });
    return !errors.length;
  }

  validateSelection(timestamp) {
    const errors = this.props.dateValidator(getUTC(timestamp * 1000));
    this.setState({ errors });
    return !errors.length;
  }

  // warnings are like errors in that they have a validation that's triggered onChange
  // however they do not prevent you from making the selection
  // they only offer a warning that what you're doing may have consequequences
  // this is optional
  validateWarning(timestamp) {
    if (!this.props.warningValidator) {
      return;
    }

    const warnings = this.props.warningValidator(getUTC(timestamp * 1000));

    this.setState({
      warnings,
    });
  }

  render() {
    const { helperText, isOpen, max, min, onClose, startDate } = this.props;

    return (
      <Modal isOpen={isOpen} onClose={onClose} className="pb6">
        <div className="b mb4">Select payment date</div>
        <Errors
          errors={this.state.errors.concat(this.state.warnings)}
          className="pb4"
        >
          <DatePicker
            min={min}
            max={max}
            onChange={this.handleDateChanged}
            selected={this.state.selected}
            startDate={startDate}
            titles={this.getTitles()}
          />
          {helperText && <p className="mv0 pt2">{helperText}</p>}
        </Errors>
        <Button
          onClick={this.handleFinish}
          className="fr-ns w-100 w-auto-ns mb5"
        >
          Select Date
        </Button>
      </Modal>
    );
  }
}

PaymentDateModal.defaultProps = {
  printDueDate: null,
  helperText: null,
  min: null,
  max: null,
  warningValidator: undefined,
};

PaymentDateModal.propTypes = {
  dateValidator: PropTypes.func.isRequired,
  warningValidator: PropTypes.func,
  printDueDate: PropTypes.string,
  helperText: PropTypes.node,
  isOpen: PropTypes.bool.isRequired,
  max: PropTypes.string.isRequired,
  min: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
  startDate: PropTypes.string.isRequired,
};

export default PaymentDateModal;
