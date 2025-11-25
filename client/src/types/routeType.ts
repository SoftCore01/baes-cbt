export type RouteType = {
  path: string;
  component: React.ComponentType;
  metadata?: {
    redirectTo?: string;
    isAuthenticated?: boolean;
  };
};
