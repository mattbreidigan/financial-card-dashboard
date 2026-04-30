import { ReactElement, useEffect } from 'react';
import { CONTACT_US_LINK } from 'utils/constants';
import { TrackService } from 'services';
import PageWrapper from 'components/App/PageWrapper';
import personInBox from 'assets/ErrorCardOops.svg';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';

dayjs.extend(utc);

// discriminatory union to type check props
// https://www.typescriptlang.org/docs/handbook/unions-and-intersections.html#discriminating-unions
interface Props {
  featureFlagData:
    | ScheduledDataVariant
    | EmergencyDataVariant
    | OffPDataVariant
    | CustomDataVariant;
}
type ScheduledDataVariant = {
  name: 'SCHEDULED';
  dateFrom: string; // ex: 2021-10-24T01:00:00.000Z
  dateTo: string;
};

type EmergencyDataVariant = {
  name: 'EMERGENCY';
};

type CustomDataVariant = {
  name: 'CUSTOM';
  message: string;
};

type OffPDataVariant = {
  name: 'OFF';
};

const dateFormatter = (date: string) => {
  const currentDate = dayjs(date);
  return `${currentDate.format('h')} ${currentDate.format('a').charAt(0)}.m.`;
};

/*
Configure variations via name here:
https://app.launchdarkly.com/card-dashboard/test/features/showScheduledMaintenanceOutage/variations
*/
const DownForMaintenanceFallback = ({
  featureFlagData,
}: Props): ReactElement => {
  useEffect(() => {
    TrackService.page('Maintenance');
  }, []);

  const renderMessage = () => {
    if (featureFlagData.name === 'SCHEDULED') {
      const { dateFrom, dateTo } = featureFlagData;
      const formattedFromDate = dateFormatter(dateFrom);
      const formattedToDate = dateFormatter(dateTo);
      const scheduledDay = dayjs(dateFrom).format('ddd, M/D');
      return `
            Mission Lane services will be unavailable from ${formattedFromDate}
            to ${formattedToDate} ET on ${scheduledDay} while we maintain our
            systems.
          `;
    }

    if (featureFlagData.name === 'EMERGENCY') {
      return (
        <>
          We're having trouble showing you this information. Please try again in
          a bit or{' '}
          <a className="nowrap pointer link" href={CONTACT_US_LINK}>
            contact us{' '}
          </a>
          if you need help now.
        </>
      );
    }

    if (featureFlagData.name === 'CUSTOM') {
      return featureFlagData.message;
    }

    return null;
  };

  return (
    <PageWrapper>
      <div className="ink pa4 sans-serif h-100 w-100 flex items-center justify-center">
        <div className="tc">
          <h2 className="mb5 pt3 f2-l">It's not you. It's us.</h2>
          <img src={personInBox} className="mb4" alt="" />
          <p className="lh-copy mb0 light-ink">{renderMessage()}</p>
        </div>
      </div>
    </PageWrapper>
  );
};
export default DownForMaintenanceFallback;
