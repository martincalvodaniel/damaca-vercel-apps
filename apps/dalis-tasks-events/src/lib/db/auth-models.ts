import "server-only"

export const AUTH_MODEL_NAMES = {
  user: "users",
  account: "accounts",
  session: "sessions",
  verification: "verifications",
  oauthClient: "oauthClient",
  oauthResource: "oauthResource",
  oauthClientResource: "oauthClientResource",
  oauthAccessToken: "oauthAccessToken",
  oauthRefreshToken: "oauthRefreshToken",
  oauthConsent: "oauthConsent",
  oauthClientAssertion: "oauthClientAssertion",
} as const
