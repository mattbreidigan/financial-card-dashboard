import React from 'react';
import cx from 'classnames';
import './Select.css';

const Select = (props) => {
  const { placeholder, children, className, selectClassName, ...selectProps } =
    props;

  return (
    <div className={cx('downArrowPaymentFormStyle relative', className)}>
      <select
        {...selectProps}
        className={cx(
          'ink ba br1 b--ink-20 input-reset pl2 pv2 pr3 lh-select bg-white w-100 sans-serif outline-0 bw1 focus-b--blue',
          selectClassName,
        )}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {children}
      </select>
    </div>
  );
};

export default Select;
