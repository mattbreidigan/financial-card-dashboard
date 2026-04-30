import React from 'react';
import cx from 'classnames';
import PropTypes from 'prop-types';
import {
  KeyValueTable,
  KeyValueTBody,
  KeyValueTD,
  KeyValueTH,
  KeyValueTR,
} from '@missionlane/react-shared-ui-library';

const BankAccountDisplay = ({ fundingAccount, className }) => (
  <blockquote className={cx('pl3 bl bw2 f6 ink b--washed-ink', className)}>
    <KeyValueTable>
      <KeyValueTBody>
        <KeyValueTR>
          <KeyValueTH className="f6 v-top">Account</KeyValueTH>
          <KeyValueTD className="ink-80">
            {fundingAccount.bankName}
            <br />
            (••••
            {fundingAccount.numberLast4})
          </KeyValueTD>
        </KeyValueTR>
      </KeyValueTBody>
    </KeyValueTable>
  </blockquote>
);

BankAccountDisplay.defaultProps = {
  className: '',
};

BankAccountDisplay.propTypes = {
  fundingAccount: PropTypes.object.isRequired,
};

export default BankAccountDisplay;
