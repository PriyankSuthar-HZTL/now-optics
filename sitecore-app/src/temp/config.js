import {
  DEFAULT_GRAPHQL_ENDPOINT_PATH,
  DEFAULT_SITECORE_EDGE_URL,
  buildGraphQLEndpoint,
} from 'lib/config';

const firstDefinedValue = (...values) => {
  for (const value of values) {
    const trimmed = value?.trim();
    if (trimmed) {
      return trimmed;
    }
  }

  return undefined;
};

const sitecoreApiKey = firstDefinedValue(
  process.env.SITECORE_API_KEY,
  process.env.NEXT_PUBLIC_SITECORE_API_KEY
);

const sitecoreApiHost = firstDefinedValue(
  process.env.SITECORE_API_HOST,
  process.env.NEXT_PUBLIC_SITECORE_API_HOST
);

const explicitGraphQLEndpoint = firstDefinedValue(
  process.env.SITECORE_GRAPHQL_ENDPOINT,
  process.env.NEXT_PUBLIC_SITECORE_GRAPHQL_ENDPOINT,
  process.env.GRAPHQL_ENDPOINT,
  process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT
);

const graphQLEndpointPath =
  firstDefinedValue(
    process.env.SITECORE_GRAPHQL_ENDPOINT_PATH,
    process.env.NEXT_PUBLIC_SITECORE_GRAPHQL_ENDPOINT_PATH
  ) || DEFAULT_GRAPHQL_ENDPOINT_PATH;

const config = {
  sitecoreApiKey: sitecoreApiKey || undefined,
  sitecoreApiHost: sitecoreApiHost || undefined,
  graphQLEndpoint:
    explicitGraphQLEndpoint || buildGraphQLEndpoint(sitecoreApiHost, graphQLEndpointPath),
  sitecoreEdgeContextId: firstDefinedValue(
    process.env.SITECORE_EDGE_CONTEXT_ID,
    process.env.NEXT_PUBLIC_SITECORE_EDGE_CONTEXT_ID
  ),
  sitecoreEdgeUrl:
    firstDefinedValue(process.env.SITECORE_EDGE_URL, process.env.NEXT_PUBLIC_SITECORE_EDGE_URL) ||
    DEFAULT_SITECORE_EDGE_URL,
};

export default config;

