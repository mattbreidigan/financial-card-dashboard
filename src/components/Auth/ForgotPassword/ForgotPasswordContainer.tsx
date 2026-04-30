import PreviousLink from 'components/General/PreviousLink';
import React from 'react';

interface ForgotPasswordContainerProps {
  children: React.ReactNode;
  header: string;
  signInButtonHeader?: boolean;
}

const ForgotPasswordContainer = ({
  children,
  header,
  signInButtonHeader = true,
}: ForgotPasswordContainerProps) => (
  <div className="flex justify-center items-center">
    <div style={{ width: '25rem' }} className="center ph3 ph0-l pt4 pt5-l">
      {signInButtonHeader && (
        <PreviousLink to="signin" text="Back to Sign in" />
      )}
      <h3>{header}</h3>
      <div className="mt4">{children}</div>
    </div>
  </div>
);

export default ForgotPasswordContainer;
