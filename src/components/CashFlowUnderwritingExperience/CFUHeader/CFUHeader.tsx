import ShowingMoneyInHand from 'assets/showingMoneyInHand.svg';
import HourglassWithWings from 'assets/hourglassWithWings.svg';
import ConfettiCone from 'assets/confettiCone.svg';
import MagnifyingGlassWithX from 'assets/magnifyingGlassWithX.svg';
import './CFUHeader.css';
import { H3 } from '@missionlane/compass-ui';
import { CFUStatus } from '..';

interface CFUHeaderProps {
  evaluationStatus: string | null;
  lineIncreaseAmount: number | null;
}

const CFUHeader = ({
  evaluationStatus,
  lineIncreaseAmount,
}: CFUHeaderProps) => {
  switch (evaluationStatus) {
    case CFUStatus.INITIAL:
      return (
        <div className="cfu-header-container">
          <div className="cfu-header">
            <H3 style={{ display: undefined }}>
              You could get a <span className="green">bonus</span> credit line
              increase!
            </H3>
          </div>
          <img
            src={ShowingMoneyInHand}
            alt="showing money in hand"
            className="cfu-header-img"
          />
        </div>
      );
    case CFUStatus.IN_PROGRESS:
      return (
        <div className="cfu-header-container">
          <div className="cfu-header">
            <H3>We're reviewing your info now</H3>
          </div>
          <img
            src={HourglassWithWings}
            alt="hourglass with wings"
            className="cfu-header-img"
          />
        </div>
      );
    case CFUStatus.APPROVED:
      return (
        <div className="cfu-header-container">
          <div className="cfu-header">
            <H3 style={{ display: undefined }}>
              You earned a bonus
              <span className="green">{` $${lineIncreaseAmount} `}</span>line
              increase!
            </H3>
          </div>
          <img
            src={ConfettiCone}
            alt="confetti cone"
            className="cfu-header-img"
          />
        </div>
      );
    case CFUStatus.DECLINED:
      return (
        <div className="cfu-header-container">
          <div className="cfu-header">
            <H3>We can't increase your line right now.</H3>
          </div>
          <img
            src={MagnifyingGlassWithX}
            alt="magnifying glass x in center"
            className="cfu-header-img"
          />
        </div>
      );
    default:
      return null;
  }
};

export default CFUHeader;
