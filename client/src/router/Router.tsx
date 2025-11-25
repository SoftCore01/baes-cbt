import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { routeConstants } from "../constants/routeConstants";
import { routes } from ".";
import type { RouteType } from "../types/routeType";

const ProtectedRoute = ({
  children,
  isAuthenticated,
}: {
  children: React.ReactNode;
  isAuthenticated: boolean;
}) => {
  if (!isAuthenticated) {
    return <Navigate to={routeConstants.signin} replace />;
  }
  return <>{children}</>;
};

const GuestRoute = ({
  children,
  isAuthenticated,
}: {
  children: React.ReactNode;
  isAuthenticated: boolean;
}) => {
  if (isAuthenticated) {
    return <Navigate to={routeConstants.test} replace />;
  }
  return <>{children}</>;
};

export default function Router({ tokenT }: { tokenT: string }) {
  const token = tokenT || "";
  const isAuthenticated = !!token;

  const authRoutes = routes.filter(
    (route: RouteType) => route.metadata?.isAuthenticated === true
  );
  const guestRoutes = routes.filter(
    (route: RouteType) => route.metadata?.isAuthenticated !== true
  );

  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* Home route */}
          <Route
            index
            element={<Navigate to={routeConstants.signin} replace />}
          />

          {/* Guest Routes */}
          {guestRoutes.map((value, index) => {
            const options = value.metadata || {};
            const component = <value.component />;

            if (options.redirectTo) {
              return (
                <Route
                  key={`guest-${index}`}
                  path={value.path}
                  element={<Navigate to={options.redirectTo} replace />}
                />
              );
            }

            return (
              <Route
                key={`guest-${index}`}
                path={value.path}
                element={
                  <GuestRoute isAuthenticated={isAuthenticated}>
                    {component}
                  </GuestRoute>
                }
              />
            );
          })}

          {/* Authenticated Routes */}
          {authRoutes.map((value, index) => {
            const options = value.metadata || {};
            const component = <value.component />;

            if (options.redirectTo) {
              return (
                <Route
                  key={`auth-${index}`}
                  path={value.path}
                  element={<Navigate to={options.redirectTo} replace />}
                />
              );
            }

            return (
              <Route
                key={`auth-${index}`}
                path={value.path}
                element={
                  <ProtectedRoute isAuthenticated={isAuthenticated}>
                    {component}
                  </ProtectedRoute>
                }
              />
            );
          })}
        </Routes>
      </BrowserRouter>
    </>
  );
}
