import { getUTC } from '@missionlane/js-utils';
import dayjs from 'dayjs';

// Statement close date is returned from LDC as the PT time stored in UTC (e.g.
// 4/1/2018 12 AM PT is returned as 4/1/2018 12 AM UTC rather than 3/31/2018 4 PM UTC).
// Because of this, just comparing the exported strings (thus removing
// timezone issues) is the easiest way to deal with these dates.
const isPastDate = (date, dateTimestamp) => {
  const format = 'YYYYMMDDHHmm';
  const deadline = getUTC(dateTimestamp)
    .hour(17)
    .minutes(0)
    .seconds(0)
    .format(format);
  return dayjs(date).format(format) >= deadline;
};

export default isPastDate;
