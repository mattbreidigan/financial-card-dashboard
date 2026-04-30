import { FC } from 'react';

const GenericBanner: FC = ({ children }) => (
  <div className="tc pv3 bg-white sans-serif">{children}</div>
);

export default GenericBanner;
