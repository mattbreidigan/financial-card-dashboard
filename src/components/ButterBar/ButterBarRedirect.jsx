import { useState } from 'react';
import { Redirect } from 'react-router-dom';

// Wraps ButterBar redirect logic.
// exposes a redirect method in render props.
// Call it to do the redirect.
const ButterBarRedirect = (props) => {
  const {
    children,
    timeBeforeRedirect = 1500,
    redirectPath = '/',
    butterBarState = {},
  } = props;
  const [shouldRedirect, setShouldRedirect] = useState();

  const redirect = () => {
    setTimeout(() => {
      setShouldRedirect(true);
    }, timeBeforeRedirect);
  };

  if (shouldRedirect) {
    return (
      <Redirect
        push
        to={{
          pathname: redirectPath,
          state: {
            butterBar: butterBarState,
          },
        }}
      />
    );
  }

  return children({ redirect });
};

export default ButterBarRedirect;
