import { Link } from 'react-router-dom';
import cx from 'classnames';
import { GetFundingAccounts_fundingAccounts } from './types/GetFundingAccounts';

interface BankAccountItem {
  fundingAccount: GetFundingAccounts_fundingAccounts;
  isDefault: boolean;
  last?: boolean;
}

const BankAccountItem = ({
  fundingAccount,
  isDefault,
  last,
}: BankAccountItem) => (
  <div>
    <div className="dn-ns">
      <li className={cx('list pv3 ph2 cf:after', { 'bb b--ink-20': !last })}>
        <div className="flex justify-between">
          <div>{fundingAccount.bankName}</div>
        </div>
        <div className="flex justify-between">
          <div className="fr tr light-ink">
            ••••
            {fundingAccount.numberLast4}
          </div>
        </div>
        <div className="flex justify-between">
          <div className="w-30">
            <Link
              to={`/delete-bank-account/${fundingAccount.id}`}
              className="blue hover-indigo link delete_account"
            >
              Delete
            </Link>
          </div>
          {!isDefault && (
            <>
              <div className="w-70 al">
                <Link
                  to={`/set-default-bank-account/${fundingAccount.id}`}
                  className="blue hover-indigo link set_default_account"
                >
                  Set as default
                </Link>
              </div>
            </>
          )}
        </div>
      </li>
    </div>
    <div className="db-ns dn">
      <li
        className={cx('list flex-ns justify-between-ns pv3 ph2 cf:after', {
          'bb b--ink-20': !last,
        })}
      >
        <div className="w-40">{fundingAccount.bankName}</div>
        <div className="w-40 ink-70">
          ••••
          {fundingAccount.numberLast4}
        </div>
        <div className="w-10 f7">
          <Link
            to={`/delete-bank-account/${fundingAccount.id}`}
            className="blue hover-indigo link delete_account"
          >
            Delete
          </Link>
        </div>
        {!isDefault ? (
          <div className="w-10 f7">
            <Link
              to={`/set-default-bank-account/${fundingAccount.id}`}
              className="blue hover-indigo link set_default_account"
            >
              Set as default
            </Link>
          </div>
        ) : (
          <div className="w-10" />
        )}
      </li>
    </div>
  </div>
);

export default BankAccountItem;
