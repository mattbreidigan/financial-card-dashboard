import { ErrorPanel } from '@missionlane/react-shared-ui-library';

interface AuthErrorProps {
  error: string | JSX.Element;
}

export const AuthError = ({ error }: AuthErrorProps) => (
  <ErrorPanel className="mb4" errors={error} />
);

const DefaultAuthError = () => {
  return (
    <AuthError
      error={"We don't recognize that email or password. Please try again."}
    />
  );
};

export default DefaultAuthError;
