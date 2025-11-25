import { routeConstants } from "../constants/routeConstants";
import SigninScreen from "../Screens/SigninScreen";
import SubmittedScreen from "../Screens/SubmittedScreen";
import TestScreen from "../Screens/TestScreen";
import WaitingScreen from "../Screens/WaitingScreen";
import type { RouteType } from "../types/routeType";

export const routes: RouteType[] = [
  {
    path: routeConstants.signin,
    component: SigninScreen,
    metadata: {
      isAuthenticated: false,
    },
  },
  {
    path: routeConstants.waiting,
    component: WaitingScreen,
    metadata: {
      redirectTo: routeConstants.signin,
      isAuthenticated: true,
    },
  },
  {
    path: routeConstants.test,
    component: TestScreen,
    metadata: {
      redirectTo: routeConstants.signin,
      isAuthenticated: true,
    },
  },
  {
    path: routeConstants.submitted,
    component: SubmittedScreen,
    metadata: {
      redirectTo: routeConstants.signin,
      isAuthenticated: true,
    },
  },
];
