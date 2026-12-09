import React from 'react';
import styled from 'styled-components';
import { LayoutDay, PageTitle, GoBack } from '@components';
import { theme } from '@style';

const Container = styled.div`
  background-color: #222;
  height: 400px;
  position: relative;
  width: 100%;

  ${theme.mediaQueries('mobileLarge')`
    width: 400px;
  `}
`;

const Svg = styled.svg``;

const SvgText = styled.text`
  font-size: 80rem;
  font-weight: 600;
  text-transform: uppercase;
`;

export const NotFoundPage = () => (
  <LayoutDay>
    <PageTitle title="404: Not found" />
    <Container>
      <Svg width="100%" height="100%">
        <defs>
          <linearGradient id="rainbow" x1="0" x2="0" y1="0" y2="100%">
            <stop stopColor="#FF5B99" offset="0%" />
            <stop stopColor="#FF5447" offset="20%" />
            <stop stopColor="#FF7B21" offset="40%" />
            <stop stopColor="#EAFC37" offset="60%" />
            <stop stopColor="#4FCB6B" offset="80%" />
            <stop stopColor="#51F7FE" offset="100%" />
          </linearGradient>
        </defs>
        <SvgText
          x="50%"
          y="30%"
          fill="url(#rainbow)"
          textAnchor="middle"
          dominantBaseline="middle"
        >
          <tspan x="50%" dy="0">day</tspan>
          <tspan x="50%" dy="80">not</tspan>
          <tspan x='50%' dy="80">found</tspan>
        </SvgText>
      </Svg>
    </Container>
    <GoBack />
  </LayoutDay>
);
