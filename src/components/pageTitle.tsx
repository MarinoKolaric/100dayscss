import { useEffect } from 'react';
import { siteTitle } from '@const';

export const PageTitle = ({ title }: { title: string }) => {
  useEffect(() => {
    document.title = `${siteTitle} | ${title}`;
  }, [title]);

  return null;
};
