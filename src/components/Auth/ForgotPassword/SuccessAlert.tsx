import { CircleCheckIcon } from '@missionlane/react-shared-ui-library';

interface SuccessAlertProps {
  message: string;
}

const SuccessAlert = ({ message }: SuccessAlertProps) => {
  return (
    <div className="pb4">
      <div
        style={{
          height: '52px',
          display: 'flex',
          alignItems: 'center',
        }}
        className="f6 ink bg-white bg-washed-green b--red green b white br3 sans-serif pr1"
      >
        <span
          className="fl bg-green br--left br3"
          style={{ height: 'inherit', width: '8px' }}
        />
        <span className="ph3">
          <CircleCheckIcon />
        </span>
        <div>{message}</div>
      </div>
    </div>
  );
};

export default SuccessAlert;
