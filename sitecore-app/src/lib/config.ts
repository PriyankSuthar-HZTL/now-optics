export type JssConfig = {
  sitecoreApiKey?: string;
  sitecoreApiHost?: string;
  graphQLEndpoint?: string;
  sitecoreEdgeContextId?: string;
  sitecoreEdgeUrl?: string;
};

export const DEFAULT_SITECORE_EDGE_URL = 'https://edge-platform.sitecorecloud.io';
export const DEFAULT_GRAPHQL_ENDPOINT_PATH = '/sitecore/api/graph/edge';

export const buildGraphQLEndpoint = (
  host?: string,
  path: string = DEFAULT_GRAPHQL_ENDPOINT_PATH
): string | undefined => {
  if (!host) {
    return undefined;
  }

  const normalizedHost = host.startsWith('http') ? host : `https://${host}`;
  const trimmedHost = normalizedHost.replace(/\/+$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  return `${trimmedHost}${normalizedPath}`;
};
