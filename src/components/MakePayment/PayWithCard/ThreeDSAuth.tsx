import { useEffect } from 'react';
import { THREE_DS_CONFIRMATION_MESSAGE } from './ThreeDSConfirmation';
import SubmittingPayment from './SubmittingPayment';
import './payWithCard.css';

interface ThreeDsAuthProps {
  redirectUrl: string;
  onComplete: () => void;
}

const ThreeDSAuth: React.FC<ThreeDsAuthProps> = ({
  redirectUrl,
  onComplete,
}) => {
  useEffect(() => {
    const handler = (event: any) => {
      if (event.data == THREE_DS_CONFIRMATION_MESSAGE) {
        onComplete();
      }
    };

    window.addEventListener('message', handler);

    return () => window.removeEventListener('message', handler);
  }, []);

  return (
    <div className="mw8 center vh-50 flex flex-column">
      <div>
        <SubmittingPayment />
      </div>
      <div>
        <iframe
          className="w-100 submittingIframe "
          src={redirectUrl}
          frameBorder="0"
        />
      </div>
    </div>
  );
};

export default ThreeDSAuth;
