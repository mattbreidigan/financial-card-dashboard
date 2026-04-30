import autoPaymentDateOptions from '../autoPaymentDateOptions';

const printDueDate = '2021-09-10';

const autopayStartDateRange = [
  15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 1, 2, 3, 4, 5, 6, 7,
  8, 9, 10,
];

const autopayDateOptions = [
  { value: 15, label: '15th', disabled: false },
  { value: 16, label: '16th', disabled: false },
  { value: 17, label: '17th', disabled: false },
  { value: 18, label: '18th', disabled: false },
  { value: 19, label: '19th', disabled: false },
  { value: 20, label: '20th', disabled: false },
  { value: 21, label: '21st', disabled: false },
  { value: 22, label: '22nd', disabled: false },
  { value: 23, label: '23rd', disabled: false },
  { value: 24, label: '24th', disabled: false },
  { value: 25, label: '25th', disabled: false },
  { value: 26, label: '26th', disabled: false },
  { value: 27, label: '27th', disabled: false },
  { value: 28, label: '28th', disabled: false },
  { value: 29, label: '29th (unavailable)', disabled: true },
  { value: 30, label: '30th (unavailable)', disabled: true },
  { value: 31, label: '31st (unavailable)', disabled: true },
  { value: 1, label: '1st', disabled: false },
  { value: 2, label: '2nd', disabled: false },
  { value: 3, label: '3rd', disabled: false },
  { value: 4, label: '4th', disabled: false },
  { value: 5, label: '5th', disabled: false },
  { value: 6, label: '6th', disabled: false },
  { value: 7, label: '7th', disabled: false },
  { value: 8, label: '8th', disabled: false },
  { value: 9, label: '9th', disabled: false },
  { value: 10, label: '10th (due date)', disabled: false },
  { value: 11, label: '11th (unavailable)', disabled: true },
  { value: 12, label: '12th (unavailable)', disabled: true },
  { value: 13, label: '13th (unavailable)', disabled: true },
  { value: 14, label: '14th (unavailable)', disabled: true },
];

describe('autoPaymentDateOptions', () => {
  it('parses from the autopayStartDateRange list correctly', () => {
    expect(autoPaymentDateOptions(printDueDate, autopayStartDateRange)).toEqual(
      autopayDateOptions,
    );
  });
});
