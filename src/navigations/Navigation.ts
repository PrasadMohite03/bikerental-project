import React from "react";
import { NavigationContainerRef, NavigationState } from "@react-navigation/native";
import Logger from "../utils/Logger";
import { RootStackParamList } from "./routes/types";

// 👇 Create a reference to Navigation Container
export const navigationRef = React.createRef<NavigationContainerRef<RootStackParamList>>();

// 👇 Logs the current route
export function parseAndLogRoute(state: NavigationState | undefined) {
  if (!state) return;

  const { routes, index } = state;
  const currentRoute = routes[index];

  Logger.info("Current route", {
    name: currentRoute?.name,
    params: currentRoute?.params,
  });
}

// 👇 Called when navigation is ready
export function setIsNavigationReady() {
  Logger.info("Navigation is ready");
}
