import React, { useEffect } from 'react';
import ReactDOM from 'react-dom';
import {
  BrowserRouter,
  Route,
  Switch,
  useHistory,
  useLocation,
} from 'react-router-dom';
import { DayPage, HomePage, NotFoundPage } from '@pages';

// Start new pages at the top. Back and forward keep the browser's own position.
const ScrollToTop = () => {
  const { pathname } = useLocation();
  const { action } = useHistory();

  useEffect(() => {
    if (action !== 'POP') window.scrollTo(0, 0);
  }, [pathname, action]);

  return null;
};

ReactDOM.render(
  <BrowserRouter>
    <ScrollToTop />
    <Switch>
      <Route exact path="/" component={HomePage} />
      <Route exact path="/days/day:day([1-9][0-9]*)" component={DayPage} />
      <Route component={NotFoundPage} />
    </Switch>
  </BrowserRouter>,
  document.getElementById('root')
);
