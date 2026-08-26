import { createOidcClient, createOidcWebClient } from "@ping-identity/rn-oidc";

import { authConfig } from "@/config/auth.config";

if (!authConfig.clientId) {
  throw new Error("Missing EXPO_PUBLIC_PING_CLIENT_ID");
}

if (!authConfig.discoveryEndpoint) {
  throw new Error("Missing EXPO_PUBLIC_PING_DISCOVERY_ENDPOINT");
}

export const oidcClient = createOidcClient({
  clientId: authConfig.clientId,
  discoveryEndpoint: authConfig.discoveryEndpoint,
  redirectUri: authConfig.redirectUri,
  scopes: authConfig.scopes,
});

export const oidcWebClient = createOidcWebClient(oidcClient);
