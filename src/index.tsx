import { createRoot } from "react-dom/client";
import "./theme.css";
import "./index.css";
import App from "./App";
import { PostHogProvider } from "@posthog/react";
import { initAnalytics } from "./analytics/posthog";
// import * as serviceWorker from './serviceWorker';

const container = document.getElementById("root");
if (!container)
  throw new Error("Failed to find the root element to mount the react app");

const root = createRoot(container);

const posthog = initAnalytics();

root.render(
  <PostHogProvider client={posthog}>
    <App />
  </PostHogProvider>
);

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
// serviceWorker.unregister();
