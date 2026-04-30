import React from 'react';
import PropTypes from 'prop-types';
import cx from 'classnames';
import { getPT } from '@missionlane/js-utils';
import {
  LeftArrowIcon,
  RightArrowIcon,
} from '@missionlane/react-shared-ui-library';

export const dateStringFormat = 'YYYYMMDD';

const getWeeks = (current, minDateParam, maxDateParam, titles) => {
  const minDate = getPT(minDateParam);
  const maxDate = getPT(maxDateParam);

  const date = current.clone().startOf('month').startOf('week');
  const end = current.clone().endOf('month').endOf('week');
  const month = current.month();

  const weeks = [];
  let week = [];

  while (date.isSameOrBefore(end, 'day')) {
    const dateString = date.format(dateStringFormat);
    week.push({
      display: date.format('D'),
      isCurrentMonth: date.month() === month,
      isSelectable:
        (!minDate || date.isSameOrAfter(minDate, 'day')) &&
        (!maxDate || date.isSameOrBefore(maxDate, 'day')),
      timestamp: date.unix(),
      title: titles && titles[dateString] ? titles[dateString] : null,
    });
    date.add(1, 'day');

    if (date.day() === 0) {
      weeks.push(week);
      week = [];
    }
  }

  return weeks;
};

const Day = ({
  display,
  isCurrentMonth,
  isSelected,
  isSelectable,
  onClick,
  timestamp,
  title,
}) => {
  const className = cx(
    'h2 w2 dib br-100 pt1',
    { 'ink-30': (!isCurrentMonth || !isSelectable) && !isSelected },
    { pointer: isSelectable },
    { 'bg-green white': isSelected },
  );

  return (
    <td className="relative pt2">
      {title && !isSelected && (
        <div className="ink-50 absolute left-0 f8 w-100 center top-0 nt1">
          {title}
        </div>
      )}

      <a
        onClick={() => {
          if (isSelectable) {
            onClick(timestamp);
          }
        }}
        className={className}
      >
        {display}
      </a>
    </td>
  );
};

class DatePicker extends React.Component {
  constructor(props) {
    super(props);
    const current = getPT(props.startDate);
    this.state = {
      current,
      weeks: getWeeks(current, props.min, props.max, props.titles),
    };

    this.handleDateClicked = this.handleDateClicked.bind(this);
    this.handleNext = this.handleNext.bind(this);
    this.handlePrevious = this.handlePrevious.bind(this);
  }

  canGoNext() {
    if (!this.props.max) {
      return true;
    }
    return this.state.current.isBefore(getPT(this.props.max), 'month');
  }

  canGoPrevious() {
    if (!this.props.min) {
      return true;
    }
    return this.state.current.isAfter(getPT(this.props.min), 'month');
  }

  handleDateClicked(timestamp) {
    this.props.onChange(timestamp);
  }

  handleNext() {
    this.setState((prevState) => {
      const current = prevState.current.add(1, 'month');
      return {
        current,
        weeks: getWeeks(
          current,
          this.props.min,
          this.props.max,
          this.props.titles,
        ),
      };
    });
  }

  handlePrevious() {
    this.setState((prevState) => {
      const current = prevState.current.subtract(1, 'month');
      return {
        current,
        weeks: getWeeks(
          current,
          this.props.min,
          this.props.max,
          this.props.titles,
        ),
      };
    });
  }

  render() {
    return (
      <table className="bg-white w-100 pa2 pa3-l tc ink table">
        <tbody>
          <tr className="ink-30">
            <td className="pa2">Sun</td>
            <td className="pa2">Mon</td>
            <td className="pa2">Tue</td>
            <td className="pa2">Wed</td>
            <td className="pa2">Thu</td>
            <td className="pa2">Fri</td>
            <td className="pa2">Sat</td>
          </tr>
          <tr>
            <td className="pv3">
              {this.canGoPrevious() && (
                <a onClick={this.handlePrevious} className="pointer">
                  <LeftArrowIcon small />
                </a>
              )}
            </td>
            <td className="pv3" colSpan="5">
              {this.state.current.format('MMMM YYYY')}
            </td>
            <td className="pv3">
              {this.canGoNext() && (
                <a onClick={this.handleNext} className="pointer">
                  <RightArrowIcon small />
                </a>
              )}
            </td>
          </tr>

          {this.state.weeks.map((week) => (
            <tr className="f6" key={week[0].timestamp}>
              {week.map((day) => (
                <Day
                  key={day.timestamp}
                  onClick={this.handleDateClicked}
                  isSelected={day.timestamp === this.props.selected}
                  {...day}
                />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
}

DatePicker.defaultProps = {
  max: null,
  min: null,
  selected: null,
  startDate: null,
  titles: null,
};

DatePicker.propTypes = {
  max: PropTypes.string,
  min: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  selected: PropTypes.number,
  startDate: PropTypes.string.isRequired,
  titles: PropTypes.object,
};

export default DatePicker;
