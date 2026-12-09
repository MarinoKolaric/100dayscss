import React from 'react';
import days, { Layout, PageTitle } from '@components';

export const HomePage = () => {
  const dayElements = days.map((Day, i) => (
    <Day key={i} />
  ));

  return (
    <Layout>
      <PageTitle title="Home" />
      {dayElements}
    </Layout>
  );
};
