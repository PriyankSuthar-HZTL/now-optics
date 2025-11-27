/**
 * For Next JS 14.x
 * In Next JS 14.x type script file wont be imported inside a JS file. 
 * cors-header.js needs the JS version of CPS setting retrival using Graph QL Client Factory JS version
 */

const {
  GraphQLRequestClient,
  getEdgeProxyContentUrl,
} = require('@sitecore-content-sdk/core/client');

/**
 * Creates a new GraphQLRequestClientFactory instance
 * @param config jss config
 * @returns GraphQLRequestClientFactory instance
 */
const createGraphQLClientFactory = (config) => {
  let clientConfig;

  if (config.sitecoreEdgeContextId) {
    clientConfig = {
      endpoint: getEdgeProxyContentUrl(config.sitecoreEdgeContextId, config.sitecoreEdgeUrl),
    };
  } else if (config.graphQLEndpoint && config.sitecoreApiKey) {
    clientConfig = {
      endpoint: config.graphQLEndpoint,
      apiKey: config.sitecoreApiKey,
    };
  } else {
    throw new Error(
      'Please configure either your sitecoreEdgeContextId, or your graphQLEndpoint and sitecoreApiKey.'
    );
  }

  return GraphQLRequestClient.createClientFactory(clientConfig);
};

module.exports = {
  createGraphQLClientFactory,
};
