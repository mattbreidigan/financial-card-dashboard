import { Redirect, RouteProps } from 'react-router-dom';
import { SecureRoute } from '@okta/okta-react';

interface Props extends RouteProps {
  available: boolean | undefined;
  redirect?: string;
}

const PrivateRoute = ({
  component: Component,
  available,
  redirect = '/',
  ...rest
}: Props) => (
  <SecureRoute
    {...rest}
    // Check auth before checking available prop
    component={available ? Component : () => <Redirect to={redirect} />}
  />
);

export default PrivateRoute;
