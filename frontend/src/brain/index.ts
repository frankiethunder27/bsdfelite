import { auth } from "app/auth";
import { API_HOST, API_PATH, API_PREFIX_PATH, API_URL } from "../constants";
import { Brain } from "./Brain";
import type { RequestParams } from "./http-client";

const isDeployedToCustomApiPath = API_PREFIX_PATH !== API_PATH;
const isDevelopment = import.meta.env.DEV;

const constructBaseUrl = (): string => {
  // In development, use the configured API_URL (defaults to localhost:8000)
  // The Vite dev server proxies /routes to the backend
  if (isDevelopment) {
    // Return empty string to use relative URLs - Vite proxy handles it
    return "";
  }

  // In production with custom API path configuration
  if (isDeployedToCustomApiPath && API_PREFIX_PATH) {
    const domain = window.location.origin || `https://${API_HOST}`;
    return `${domain}${API_PREFIX_PATH}`;
  }

  // In production with explicit API_URL configured
  if (API_URL && API_URL !== "http://localhost:8000") {
    return API_URL;
  }

  // In production with API_HOST configured
  if (API_HOST) {
    return `https://${API_HOST}${API_PATH}`;
  }

  // Fallback: use same origin (for when backend is proxied through Vercel)
  return "";
};

type BaseApiParams = Omit<RequestParams, "signal" | "baseUrl" | "cancelToken">;

const constructBaseApiParams = (): BaseApiParams => {
  return {
    credentials: "include",
    secure: !isDevelopment,
  };
};

const constructClient = () => {
  const baseUrl = constructBaseUrl();
  const baseApiParams = constructBaseApiParams();

  console.log("[Brain] API Base URL:", baseUrl || "(same origin)");

  return new Brain({
    baseUrl,
    baseApiParams,
    customFetch: (url, options) => {
      if (isDeployedToCustomApiPath && API_PREFIX_PATH) {
        // Remove /routes/ segment from path if the api is deployed and made accessible through
        // another domain with custom path different from the databutton proxy path
        return fetch(url.replace(API_PREFIX_PATH + "/routes", API_PREFIX_PATH), options);
      }

      return fetch(url, options);
    },
    securityWorker: async () => {
      return {
        headers: {
          Authorization: await auth.getAuthHeaderValue(),
        },
      };
    },
  });
};

const brain = constructClient();

export default brain;
