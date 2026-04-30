import PropTypes from 'prop-types';

const AutoPayDateSelect = ({ className, onChange, selected, dateOptions }) => (
  <div className={`${className} downArrowPaymentFormStyle relative`}>
    <select
      onChange={(e) => onChange(parseInt(e.target.value))}
      className="ink br1 input-reset pl2 pv2 pr3 lh-select bg-white w-100 sans-serif bw1 b--ink-20 focus-b--blue outline-0"
      value={selected}
    >
      {dateOptions.map((day) => (
        <option
          value={day.value}
          key={day.value || 'disabled'}
          disabled={day.disabled}
        >
          {day.label}
        </option>
      ))}
    </select>
  </div>
);

AutoPayDateSelect.defaultProps = {
  className: '',
  selected: null,
  helperText: null,
};

AutoPayDateSelect.propTypes = {
  className: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  selected: PropTypes.number,
};

export default AutoPayDateSelect;
