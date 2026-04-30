import './LearnMoreCTA.css';
import throwingMoney from 'assets/throwingMoney.svg';

interface LearnMoreCTAProps {
  onClick: () => void;
}

const LearnMoreCTA: React.FC<LearnMoreCTAProps> = ({ onClick }) => (
  <div className="LearnMoreCTA">
    <div className="LearnMoreCTA_copy">
      <span className="LearnMoreCTA_header">
        Don&apos;t wait for your credit
      </span>
      <span className="LearnMoreCTA_message">
        Pay from a Plaid-linked account for immediate processing.
      </span>
      <span className="LearnMoreCTA_button" onClick={onClick}>
        Learn More
      </span>
    </div>
    <div className="LearnMoreCTA_illustration">
      <img src={throwingMoney} alt="hand with money" />
    </div>
  </div>
);

export default LearnMoreCTA;
