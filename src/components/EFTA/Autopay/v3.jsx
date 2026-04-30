import React from 'react';
import dayjs from 'dayjs';
import { Checkbox } from '@missionlane/react-shared-ui-library';
import { formatCents } from '@missionlane/js-utils';
import { getOrdinalFromDayOfMonth } from '../../../utils/getOrdinalDate';
import { cardSupportPhone } from '../../../utils/contact';

const getPaymentTypeString = (paymentType, amount) => {
  if (paymentType === 'MINIMUM_PAYMENT') {
    return 'minimum payment amount';
  }
  if (paymentType === 'STATEMENT_BALANCE') {
    return 'statement balance amount';
  }
  if (paymentType === 'CUSTOM_AMOUNT') {
    return `fixed amount of ${formatCents(amount)}`;
  }
  return undefined;
};

const EFTA = ({
  fundingAccountLast4,
  amount,
  paymentType,
  dayOfMonth,
  onChange,
  disabled,
  customerFullName,
  customerId,
}) => (
  /* eslint-disable max-len */
  <div className="efta">
    <style
      /* eslint-disable react/no-danger */
      dangerouslySetInnerHTML={{
        __html: `
      @media print and (min-width:400px)  {
        .efta {
          position: fixed;
          background: white;
          z-index:1000;
          top:0;
          left:0;
          bottom:0;
          right:0;
          font-size:11px;
        }
        .efta .container {
          overflow:visible;
          border:0;
          padding:0;
          height:auto;
        }
        .efta label {
          font-size:11px;
          font-weight:500;
        }
        .efta .checkbox-wrapper {
          border:0;
          padding:0;
        }
      }
      @media print {
        .efta {
          position: fixed;
          background: white;
          z-index:1000;
          top:0;
          left:0;
          bottom:0;
          font-size:8px;
        }
        .efta .container {
          overflow:visible;
          border:0;
          paddingRight:50px;
          height:2022px;
          width:679px
        }
        .efta label {
          font-size:11px;
          font-weight:500;
        }
        .efta .checkbox-wrapper {
          border:0;
          padding:0;
        }
      }
    `,
      }}
    />
    <div className="container bg-white h-50 overflow-scroll pa3 vh-50 ba b--haze light-ink">
      <div>
        <p>
          <strong>AUTOMATIC PAYMENT AUTHORIZATION</strong>
        </p>
        <p>
          By clicking “Save Auto Pay”, you are enrolling in the automatic
          payment program (the “Program”) with{' '}
          {'Transportation Alliance Bank, Inc. dba TAB Bank (“TAB”)'}, the
          creditor on your Account and issuer of your credit card, and Mission
          Lane LLC (“Mission Lane”), the servicer. You are authorizing the
          funding and payment of your credit card account through electronic
          fund transfers, pursuant to the following automatic payment
          authorization (“Auto Pay Authorization”).
        </p>
        <ol>
          <li>
            <u>Electronic Payments Authorization.</u> You hereby authorize and
            direct Mission Lane (which includes, for the purpose of this Auto
            Pay Authorization, successors, assigns, agents, and service
            providers), on behalf of TAB Bank , to originate ACH credit and
            debit entries, to transfer funds to or from your bank account ending
            in {fundingAccountLast4} or any substitute deposit account that you
            or your financial institution later supply you (“your Bank
            Account”), or a subsequent financial institution you designate (both
            “Your Financial Institution”) and to debit that account for the
            {getPaymentTypeString(paymentType, amount)} on
            {getOrdinalFromDayOfMonth(dayOfMonth)} of each month (“Payment
            Date”).
          </li>
          <li>
            <u>Automated Payment Amount.</u>
            <ol type="a">
              <li>
                <strong>Minimum Payment.</strong> If you select the “Minimum
                Payment” automatic payment option, Mission Lane will debit your
                Bank Account for “Total Minimum Payment Due” as shown on your
                billing statement, less any payments already made, or your
                current balance – whichever is the lower of the two amounts
                (“Minimum Payment”).
              </li>
              <li>
                <strong>Statement Balance.</strong> If you select the “Statement
                Balance” automatic payment option, Mission Lane will debit your
                Bank Account for the statement balance as shown on your monthly
                billing statement, less any payments already made, or the
                current balance as of the Payment Date – whichever is the lower
                of the two amounts (“Statement Balance”).
              </li>
              <li>
                <strong>Fixed Amount.</strong> If you select the “Fixed Amount”
                automatic payment option, Mission Lane will debit your Bank
                Account for the fixed amount that you selected (“Fixed Amount”).
                If the Fixed Amount is less than the Total Minimum Payment Due,
                you understand that the Minimum Payment amount will be debited
                from your Bank Account. If the Fixed Amount is greater than the
                current balance, Mission Lane will debit the current balance.
              </li>
              <li>
                You understand that each such debit will occur on the Payment
                Date. You will ensure that there are sufficient funds in your
                Bank Account on the Payment Date to pay the amount of the debit.
                If your account is past due, you may be responsible for making
                an additional payment to bring your account current. You
                understand that if your account is cancelled and there is an
                outstanding balance on your account, Mission Lane will continue
                to automatically debit your Bank Account unless you terminate
                participation in the Program in accordance with the procedures
                set forth in paragraph 5 below.
              </li>
            </ol>
          </li>
          <li>
            <u>Authorization to Correct Errors and Modify Payments.</u> In the
            event there is an error in seeking any payment you authorized, you
            authorize Mission Lane to correct the error by initiating an
            electronic debit or credit, as applicable, to your Bank Account in
            the amount of the error on or after the date any such error occurs.
            Instead of or in addition to any payments you authorized, you
            authorize Mission Lane to seek payment from your Bank Account for
            any amount and on any date that you subsequently confirm by phone or
            email.
          </li>
          <li>
            <u>Bank-Imposed Fees.</u> You understand that Your Financial
            Institution may charge you a fee if a payment is returned unpaid,
            and you agree that Mission Lane is not liable to you regarding any
            such fees.
          </li>
          <li>
            <u>Canceling this Authorization.</u> You may cancel your
            participation in the Program by managing your payments after logging
            into your online account, sending Mission Lane a message after
            logging into your online account, calling Mission Lane at{' '}
            {cardSupportPhone}, or writing Mission Lane LLC, P.O. Box 105286,
            Atlanta, GA 30304. You agree to notify Mission Lane that you wish to
            revoke this Auto Pay Authorization in such time and manner so as to
            afford Mission Lane a reasonable opportunity (typically three
            business days) to act on your request. You understand that this Auto
            Pay Authorization will remain in full force and effect until you
            notify Mission Lane that you wish to revoke this Auto Pay
            Authorization.
            <p>
              You understand Mission Lane may choose not to execute your
              automatic payment or cancel your participation in the Program, and
              will provide notice to you upon doing so, if payment(s) from your
              Bank Account are returned or if your credit card account is
              restricted due to suspicious activity.
            </p>
          </li>
          <li>
            <u>Miscellaneous.</u> You certify that you are an authorized signer
            on your Bank Account. If you inadvertently transpose a digit or make
            a similar error in providing Mission Lane with information about a
            payment method, you will notify Mission Lane and provide the correct
            Bank Account information. You authorize Mission Lane to correct the
            error after verifying the information.
          </li>
        </ol>
      </div>
    </div>
    <p>
      You acknowledge, understand, and agree to the terms of this Auto Pay
      Authorization and, by clicking below, agree to be bound by them. You
      acknowledge that you had the opportunity to print or save this Auto Pay
      Authorization.
    </p>
    <p>
      <span
        onClick={() => {
          if (navigator.userAgent.match(/safari/i)) {
            document.execCommand('print', false, null);
          } else {
            window.print();
          }
        }}
        className="link inline-link blue hover-indigo pointer"
      >
        Print and save
      </span>{' '}
      a copy of this authorization for your records.
    </p>
    <form>
      <div className="items-start flex">
        <div
          style={{ display: 'inline-block', marginRight: '5px' }}
          className="checkbox-wrapper mr3 pa3 br2 bg-white b--ink-30 ba"
        >
          <Checkbox
            disabled={disabled}
            onChange={(e) => onChange(e.target.checked)}
            name="eftaAgree"
            id="eftaAgree"
          />
        </div>
        <label className="f6 light-ink" htmlFor="eftaAgree">
          I have read and agree to the terms and conditions of the Auto Pay
          Authorization on {dayjs().format('MM/DD/YYYY')}.
        </label>
      </div>
      <div style={{ marginTop: '50px' }} className="dn">
        {customerFullName} {customerId} Card-Auto-Pay-EFTA-Version2
      </div>
    </form>
  </div>
);

export default EFTA;
