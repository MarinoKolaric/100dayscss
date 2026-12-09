import React from 'react';
import styled from 'styled-components';
import '../style/resets.scss';
import { theme } from '@style';
import { Header, Footer } from '@components';

const Main = styled.main`
  display: grid;
  grid-gap: 50px;
  grid-template-columns: repeat(auto-fill, minmax(100%, 400px));
  justify-items: center;
  margin: 50px 12px;


  ${theme.mediaQueries('mobileLarge')(`
    grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  `)}
  ${theme.mediaQueries('laptop')(`
    grid-gap: 32px;
    justify-items: start;
    margin: 52px 100px;
  `)}
`;

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <div>
        <Header />
        <Main>{children}</Main>
        <Footer />
      </div>
    </>
  );
};
