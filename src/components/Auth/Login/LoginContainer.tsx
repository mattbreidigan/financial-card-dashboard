import { H3, P2 } from '@missionlane/compass-ui';
import React, { useEffect } from 'react';

interface LoginContainerProps {
  children: React.ReactNode;
}

const useTabTitle = (title: string): void => {
  useEffect(() => {
    document.title = title;
  });
};

const LoginContainer = ({ children }: LoginContainerProps) => {
  useTabTitle('Log in to Mission Lane');
  return (
    <div className="flex justify-center items-center">
      <div style={{ width: '23rem' }} className="center ph3 ph0-l pt4 pt5-l">
        <div className="mb4">
          <H3>Log in to your account</H3>
        </div>
        <P2>
          Your Mission Lane account is just a few clicks away. Log in below:
        </P2>
        <div className="mt4">{children}</div>
      </div>
    </div>
  );
};

export default LoginContainer;
