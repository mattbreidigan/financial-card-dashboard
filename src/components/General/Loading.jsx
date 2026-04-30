import React from 'react';
import Lockup from 'components/General/Lockup';
import PageWrapper from 'components/App/PageWrapper';

const Loading = () => <Lockup id="loading">Loading...</Lockup>;

export const LoadingPage = () => (
  <PageWrapper>
    <Loading />
  </PageWrapper>
);

export default Loading;
