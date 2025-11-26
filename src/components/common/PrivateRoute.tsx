import React from 'react';
import { Route, Redirect, RouteProps } from 'react-router-dom';
import { getCurrentUser } from '../../utils/authService';

const PrivateRoute: React.FC<RouteProps> = ({ component: Component, ...rest }) => {
  if (!Component) return null;
  return (
    <Route
      {...rest}
      render={props =>
        getCurrentUser() ? (
          <Component {...props} />
        ) : (
          <Redirect to="/login" />
        )
      }
    />
  );
};

export default PrivateRoute; 