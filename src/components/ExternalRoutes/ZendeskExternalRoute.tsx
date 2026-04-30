import { LoadingPage } from '../General/Loading';

const ZendeskExternalRoute = () => {
  window.location.href = process.env.REACT_APP_ZENDESK_URL as string;
  return <LoadingPage />;
};

export default ZendeskExternalRoute;
