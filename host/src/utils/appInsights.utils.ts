import { ApplicationInsights } from "@microsoft/applicationinsights-web";
import { ReactPlugin } from "@microsoft/applicationinsights-react-js";

export function initializeAppInsights(connectionString: string, reactPlugin: ReactPlugin) {
  const appInsights = new ApplicationInsights({
    config: {
      connectionString,
      extensions: [reactPlugin],
      enableAutoRouteTracking: true,
    },
  });
  appInsights.loadAppInsights();
  return appInsights;
}