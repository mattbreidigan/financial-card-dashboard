import React from 'react';

interface LoginInfoSectionProps {
  headerText: string;
  message: string | React.ReactNode;
}

const LoginInfoSection = ({ headerText, message }: LoginInfoSectionProps) => (
  <div className="mb4 mb5-ns">
    <div className="mt4 mb2">
      <strong>{headerText}</strong>
    </div>
    <p>{message}</p>
  </div>
);

export default LoginInfoSection;
