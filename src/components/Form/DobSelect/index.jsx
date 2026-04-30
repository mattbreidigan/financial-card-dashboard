import dayjs from 'dayjs';
import PropTypes from 'prop-types';
import { Errors } from '@missionlane/react-shared-ui-library';

import Select from '../Select';

const MonthSelect = (props) => (
  <Select placeholder="Month" {...props}>
    <option key="0" value="01">
      Jan
    </option>
    <option key="1" value="02">
      Feb
    </option>
    <option key="2" value="03">
      Mar
    </option>
    <option key="3" value="04">
      Apr
    </option>
    <option key="4" value="05">
      May
    </option>
    <option key="5" value="06">
      June
    </option>
    <option key="6" value="07">
      July
    </option>
    <option key="7" value="08">
      Aug
    </option>
    <option key="8" value="09">
      Sept
    </option>
    <option key="9" value="10">
      Oct
    </option>
    <option key="10" value="11">
      Nov
    </option>
    <option key="11" value="12">
      Dec
    </option>
  </Select>
);

const YearSelect = (props) => {
  const { earliest, latest, ...selectProps } = props;

  const options = [];
  for (let year = parseInt(latest); year >= parseInt(earliest); year--) {
    options.push(
      <option key={year} value={year}>
        {year}
      </option>,
    );
  }

  return (
    <Select placeholder="Year" {...selectProps}>
      {options}
    </Select>
  );
};

YearSelect.propTypes = {
  earliest: PropTypes.string.isRequired,
  latest: PropTypes.string.isRequired,
};

// year and month are 1-indexed strings.
const DaySelect = (props) => {
  const { month, year, ...selectProps } = props;

  let daysInMonth = 0;
  if (month && year) {
    daysInMonth = dayjs(`${year}-${month}`).daysInMonth();
  }

  const options = [];
  for (let day = 1; day <= daysInMonth; day++) {
    const value = `${day < 10 ? `0${day}` : day}`;
    options.push(
      <option key={day} value={value}>
        {day}
      </option>,
    );
  }

  return (
    <Select placeholder="Day" {...selectProps}>
      {options}
    </Select>
  );
};

const DobSelect = ({ errors, month, day, year, onInputChange }) => (
  <Errors errors={errors}>
    <YearSelect
      name="year"
      value={year}
      onChange={onInputChange}
      earliest={dayjs().subtract(123, 'years').format('YYYY')}
      latest={dayjs().subtract(18, 'years').format('YYYY')}
      className="dib mb2 mr2 w-40 w-30-ns"
      selectClassName={errors.length ? 'b--dark-red' : ''}
    />
    <MonthSelect
      name="month"
      value={month}
      onChange={onInputChange}
      className="dib mb2 mr2 w-50 w-30-ns"
      selectClassName={errors.length ? 'b--dark-red' : ''}
    />
    <DaySelect
      name="day"
      value={day}
      onChange={onInputChange}
      month={month}
      year={year}
      className="dib mb2 mr2 w-40 w-30-ns"
      selectClassName={errors.length ? 'b--dark-red' : ''}
    />
  </Errors>
);

DobSelect.defaultProps = {
  errors: [],
  onInputChange: () => {},
  month: '',
  day: '',
  year: '',
};

DobSelect.propTypes = {
  errors: PropTypes.array,
  onInputChange: PropTypes.func,
  month: PropTypes.string,
  day: PropTypes.string,
  year: PropTypes.string,
};

export { DobSelect };
