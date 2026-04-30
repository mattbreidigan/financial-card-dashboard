import dayjs from 'dayjs';
import { gql, useQuery } from '@apollo/client';
import { B, H4, P4 } from '@missionlane/compass-ui';
import { KardBody } from '@missionlane/react-shared-ui-library';
import { Kard } from '@missionlane/react-shared-ui-library';
import Loading from 'components/General/Loading';
import { CreditScoreQuery } from './types/CreditScoreQuery';
import LogoTransUnion from 'assets/logoTransunion.png';
import ProgressBar from './ProgressBar/ProgressBar';

interface CreditScoreProps {
  className?: string;
}

export const CREDIT_SCORE_QUERY = gql`
  query CreditScoreQuery {
    customer {
      id
      creditInfo {
        vantageScore
        fetchedAtDateTime
      }
    }
  }
`;

const CreditScore = ({ className }: CreditScoreProps) => {
  const { data, loading } = useQuery<CreditScoreQuery>(CREDIT_SCORE_QUERY);
  const { vantageScore, fetchedAtDateTime } = data?.customer?.creditInfo || {};

  if (loading) return <Loading />;
  if (!vantageScore || !fetchedAtDateTime) return null;

  const formattedDate = dayjs(fetchedAtDateTime).format('MM/DD/YY');

  return (
    <Kard className={className}>
      <KardBody>
        <div className="flex justify-between items-start mb2">
          <H4>{vantageScore} Credit Score</H4>
          <img
            // negative margin to vertically center image with text
            className="nt2 nt1-l"
            src={LogoTransUnion}
            alt="TransUnion Logo"
          />
        </div>
        <ProgressBar progress={vantageScore / 850} />
        <P4>
          <B color="ink">Updated {formattedDate}.&nbsp;</B>
          Calculated by TransUnion using the VantageScore 3.0 model, which
          ranges from 300 to 850.
        </P4>
      </KardBody>
    </Kard>
  );
};

export default CreditScore;
