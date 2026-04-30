import { useEffect, useState } from 'react';
import { Errors } from '@missionlane/react-shared-ui-library';
import { dateStringFormat as datePickerStringFormat } from 'components/DatePicker';
import PaymentDateModal from 'components/PaymentDateModal';
import paymentAlreadyScheduled from 'utils/paymentAlreadyScheduled';
import isPastDate from 'utils/isPastDate';
import dayjs from 'dayjs';
import PaymentOutageMessage from 'components/MakePayment/PaymentOutageMessage';
import { PaymentType, ActivityState } from 'graphql/globalTypes';
import { MakePaymentQuery_account_paymentInfo } from './gql/types/MakePaymentQuery';
import { getET } from '@missionlane/js-utils';
import {
  MakePaymentPaymentDateId,
  MakePaymentPaymentType,
  PaymentDateId,
  PaymentValue,
} from './types';
import { UpcomingPaymentsQuery_account_upcomingPayments } from './types/UpcomingPaymentsQuery';
import { Notification } from '@missionlane/compass-ui';
import { List, ListItem } from '@missionlane/compass-ui';

const displayFormat = 'dddd, MMMM D, YYYY';

const datePickerHelperText = (isPayingCustomAmount: boolean) => (
  <span>
    {!isPayingCustomAmount && (
      <span>
        You can schedule a payment up to 90 days from today&rsquo;s date using
        the &lsquo;Pay another amount&rsquo; option.
      </span>
    )}
  </span>
);

const hasMadeMaxPayments = (
  upcomingPayments: UpcomingPaymentsQuery_account_upcomingPayments[],
) => upcomingPayments.length >= 3;

const maxPaymentsError =
  "You've already scheduled the maximum of 3 future payments.";

interface Props {
  showWarning: boolean;
  customPaymentDate: string | null;
  immediatePaymentDate: string;
  selected: MakePaymentPaymentDateId;
  amountType: MakePaymentPaymentType;
  paymentInfo: MakePaymentQuery_account_paymentInfo;
  onChange: (selected: MakePaymentPaymentDateId, date: string | null) => void;
  onCustomDateChange: (date: string) => void;
  upcomingPayments?: UpcomingPaymentsQuery_account_upcomingPayments[];
  className?: string;
  showPaymentsOutage?: boolean;
}

const PaymentDateV2 = ({
  showWarning,
  customPaymentDate,
  immediatePaymentDate,
  selected = 'immediately',
  amountType,
  paymentInfo,
  onChange,
  onCustomDateChange,
  upcomingPayments,
  className,
  showPaymentsOutage,
}: Props) => {
  const [errors, setErrors] = useState<string[]>([]);
  const [warnings, setWarnings] = useState<string[]>([]);
  const [isDatePickerOpen, setIsDatePickerOpen] = useState<boolean>(false);
  // TODO use Formik for the form state and get rid of this state
  const [map, setMap] = useState<
    Record<PaymentDateId, PaymentValue<string | null>>
  >({
    immediately: {
      value: immediatePaymentDate,
      display: dayjs(immediatePaymentDate).format(displayFormat),
    },
    earliest: {
      value: immediatePaymentDate,
      display: dayjs(immediatePaymentDate).format(displayFormat),
    },
    scheduledDate: {
      value: customPaymentDate,
      display: customPaymentDate
        ? dayjs(customPaymentDate).format(displayFormat)
        : '',
    },
  });

  useEffect(() => {
    if (selected) handleSelectionChanged(selected);
  }, []);

  useEffect(() => {
    revalidate();
  }, [amountType]);

  useEffect(() => {
    if (immediatePaymentDate !== map.immediately.value) {
      resetImmediatePaymentDate();
    }
  }, [immediatePaymentDate]);

  useEffect(() => {
    if (
      (showPaymentsOutage && selected === PaymentDateId.immediately) ||
      (!showPaymentsOutage && selected === PaymentDateId.earliest)
    ) {
      // if an outage has started or ended, clear the payment date values so the user
      // cannot accidentally schedule a payment for an undesired date
      onChange(null, null);
    }
  }, [showPaymentsOutage, selected]);

  function resetImmediatePaymentDate() {
    setMap((prevMap) => ({
      ...prevMap,
      immediately: {
        value: immediatePaymentDate,
        display: dayjs(immediatePaymentDate).format(displayFormat),
      },
      earliest: {
        value: immediatePaymentDate,
        display: dayjs(immediatePaymentDate).format(displayFormat),
      },
    }));
  }

  function revalidate() {
    if (selected) {
      const date = map[selected].value;
      const validatedDate = date && validateDate(date) ? date : '';
      onChange(selected, validatedDate);
    }
  }

  function handleSelectionChanged(
    id: `${PaymentDateId}` | 'select-another-date',
  ) {
    if (id.includes('select-another-date') || id === 'select-another-date') {
      handleSelectDateClicked();
      return;
    }

    let date = map[id] ? map[id].value : '';
    if (date && !validateDate(date)) {
      date = null;
    }

    onChange(id, date);
  }

  function handleDatePickerDateChanged(date: string) {
    // Update the errors but don't block anything if we fail validation
    validateDate(date);

    setMap((prevMap) => ({
      ...prevMap,
      scheduledDate: {
        value: date,
        display: dayjs(date).format(displayFormat),
      },
    }));

    onCustomDateChange(date);
    onChange(PaymentDateId.scheduledDate, date);
    selected = PaymentDateId.scheduledDate;
  }

  function handleSelectDateClicked() {
    if (!validateShowDatePicker() || showWarning) {
      return;
    }
    toggleDatePicker();
  }

  function toggleDatePicker() {
    setIsDatePickerOpen((prevValue) => !prevValue);
  }

  function validateDate(date: string) {
    const newErrors = dateValidationErrors(date);
    const newWarnings = dateValidationWarnings(date);
    setErrors(newErrors);
    setWarnings(newWarnings);
    return !newErrors.length;
  }

  function dateValidationErrors(date: string) {
    const newErrors = [];
    const upcomingPaymentsList = upcomingPayments || [];

    if (paymentAlreadyScheduled(date, upcomingPaymentsList)) {
      newErrors.push("You've already scheduled a payment for that date.");
    }
    return newErrors;
  }

  function dateValidationWarnings(date: string) {
    return paymentInfo.minimumDue > 0 &&
      isPastDate(date, paymentInfo.printDueDate)
      ? [
          'This scheduled date is past your due date, so you’ll still need to make your minimum payment to avoid additional fees or finance charges.',
        ]
      : [];
  }

  function validateShowDatePicker() {
    const newWarnings = [];

    const scheduledPayments = (upcomingPayments || []).filter(
      (payment) => payment.state === ActivityState.SCHEDULED,
    );

    if (hasMadeMaxPayments(scheduledPayments)) {
      newWarnings.push(maxPaymentsError);
    }

    setWarnings(newWarnings);

    return !newWarnings.length;
  }

  function futureDateByDays(days: number) {
    const futureDate = getET().add(days, 'd').format(datePickerStringFormat);
    return futureDate;
  }

  const FIRST_SCHEDULED_PAYMENT_DATE = futureDateByDays(1);
  const LAST_SCHEDULED_PAYMENT_DATE = futureDateByDays(90);

  return (
    <div className={className}>
      {showWarning && (
        <Notification level="warning">
          Some options are currently unavailable. We apologize for the
          inconvenience.
        </Notification>
      )}
      <Errors errors={errors.concat(warnings)}>
        <List
          variant="selectable"
          onChange={handleSelectionChanged}
          selected={selected ? selected : ''}
        >
          {!showPaymentsOutage ? (
            <ListItem
              id="immediately"
              label="Immediately"
              description={map.immediately.display}
              iconProps={{ icon: 'calendar', iconColor: 'green' }}
            />
          ) : (
            // If there's a payments outage, we allow the user to schedule a payment for tomorrow instead
            <ListItem
              id="earliest"
              label="Earliest Date"
              description={map.earliest.display}
              iconProps={{ icon: 'calendar', iconColor: 'green' }}
            />
          )}
          {map.scheduledDate.value && (
            <ListItem
              id="scheduledDate"
              label="Scheduled Date"
              description={map.scheduledDate.display}
              iconProps={{ icon: 'calendar', iconColor: 'green' }}
            />
          )}
          <ListItem
            id={`select-another-date${showWarning ? '--disabled' : ''}`}
            disabled={showWarning}
            label="Select another date"
            colorTheme="blue"
            iconProps={{ icon: 'calendar' }}
          />
        </List>
      </Errors>
      <p className="db ink-50 mv2 sans-serif">
        Payments received after 5:59 p.m. ET will be credited as of the next
        day.
      </p>
      <PaymentDateModal
        dateValidator={dateValidationErrors}
        printDueDate={paymentInfo.printDueDate}
        helperText={datePickerHelperText(
          amountType === PaymentType.ONE_TIME_FIXED,
        )}
        isOpen={isDatePickerOpen}
        max={LAST_SCHEDULED_PAYMENT_DATE}
        min={FIRST_SCHEDULED_PAYMENT_DATE}
        onChange={handleDatePickerDateChanged}
        onClose={toggleDatePicker}
        startDate={FIRST_SCHEDULED_PAYMENT_DATE}
      />
      <PaymentOutageMessage />
    </div>
  );
};

export default PaymentDateV2;
