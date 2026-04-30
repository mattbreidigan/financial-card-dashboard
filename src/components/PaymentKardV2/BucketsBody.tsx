import { P3, B, Link, Notification } from '@missionlane/compass-ui';
import { getUTC, formatCents } from '@missionlane/js-utils';

interface PastDueBodyProps {
  message: string;
  printDueDate: string | null | undefined;
  pastDueBalance: number | undefined;
  minimumDue: number | undefined;
}

const BucketsBody = ({
  message,
  printDueDate,
  pastDueBalance,
  minimumDue,
}: PastDueBodyProps) => {
  const moreInfoUrl = `${process.env.REACT_APP_ZENDESK_URL}/hc/en-us/`;
  const formattedDueDate = getUTC(printDueDate).format('MMM D');
  return (
    <div className="pt0 pb3-l pb3-ns ph-0">
      <div className="flex flex-wrap items-end justify-between mb4">
        <div className="flex flex-column mb1 w-70 w-50-ns">
          <P3 style={styles.label}>Past Due Balance</P3>
          <P3 color="red" style={styles.label}>
            <B>{formatCents(pastDueBalance)}</B>
          </P3>
        </div>
        <div className="flex flex-column mb1 w-30 w-50-ns">
          <P3 style={styles.label}>Due Date</P3>
          <P3 color="red" style={styles.label}>
            <B>Now</B>
          </P3>
        </div>
        <div className="flex flex-column w-70 w-50-ns">
          <P3 style={styles.label}>Minimum Payment</P3>
          <P3 color="ink" style={styles.label}>
            <B>{formatCents(minimumDue)}</B>
          </P3>
        </div>
        <div className="flex flex-column w-30 w-50-ns">
          <P3 style={styles.label}>Due Date</P3>
          <P3 color="ink" style={styles.label}>
            <B>{formattedDueDate}</B>
          </P3>
        </div>
      </div>
      <Notification variant="inline" level="error">
        {message}&nbsp;
        <Link onPress={() => window.open(moreInfoUrl)}>Get more info</Link>
      </Notification>
    </div>
  );
};

export default BucketsBody;

const styles = {
  label: {
    margin: 0,
  },
};
