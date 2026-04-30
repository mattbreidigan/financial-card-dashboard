import React from 'react';
import Loading from 'components/General/Loading';

const withLoading = (WrappedComponent) => (props) =>
  props.loading ? <Loading /> : <WrappedComponent {...props} />;

export default withLoading;
