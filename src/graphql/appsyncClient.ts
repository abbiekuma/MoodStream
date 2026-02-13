import { ApolloClient, InMemoryCache, HttpLink, split } from "@apollo/client";
import { createAuthLink } from "aws-appsync-auth-link";
import { createSubscriptionHandshakeLink } from "aws-appsync-subscription-link";
import { awsConfig } from "../aws-exports";

(window as any).global = window;

const httpLink = new HttpLink({
  uri: awsConfig.url,
});

const authLink = createAuthLink({
  url: awsConfig.url,
  region: awsConfig.region,
  auth: {
    type: "API_KEY",
    apiKey: awsConfig.auth.apiKey,
  },
});

const link = createSubscriptionHandshakeLink(
  {
    url: awsConfig.url, // ⭐must be HTTP endpoint！
    region: awsConfig.region,
    auth: {
      type: "API_KEY",
      apiKey: awsConfig.auth.apiKey,
    },
  },
  authLink.concat(httpLink),
);

export const appsyncClient = new ApolloClient({
  link,
  cache: new InMemoryCache(),
});
