/**
 * The config here is relied on by apollo CLI, and VS Code, and other local tools.
 * It is not used in deployed environments, or even when run via npm start.
 * (See www.apollographql.com/docs/devtools/apollo-config for more details)
 */

module.exports = {
  client: {
    service: {
      name: 'cc-api-orc',
      url: 'https://cc-api-orc-apollo.internal.gcp.missionlane-staging.com/graphql',
      headers: {
        Accept: 'application/json',
        'requester-id': '20000000009',
        role: 'customer',
      },
    },
  },
};
