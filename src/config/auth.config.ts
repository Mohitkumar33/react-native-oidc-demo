export const authConfig = {
  clientId: process.env.EXPO_PUBLIC_PING_CLIENT_ID ?? "",
  discoveryEndpoint: process.env.EXPO_PUBLIC_PING_DISCOVERY_ENDPOINT ?? "",
  redirectUri: "reactnativeoidcdemo://callback",
  scopes: ["openid", "profile"],
};
