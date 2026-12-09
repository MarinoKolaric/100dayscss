import React from 'react';
import { MdArrowBack } from 'react-icons/md';
import styled from 'styled-components';
import { theme } from '@style';
import { Link } from 'react-router-dom';

const LinkWrapper = styled(Link)`
  align-items: center;
  display: flex;
  font-size: ${theme.fontSize.lg};
  padding-top: 16px;
`;

export const GoBack = () => {
  return (
    <LinkWrapper to="/">
      <MdArrowBack /> <p>Go back</p>
    </LinkWrapper>
  );
};
