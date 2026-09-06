import { useState } from "react";

import { oidcWebClient } from "@/auth/oidc-client";

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const signIn = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const result = await oidcWebClient.authorize();

      if (result.type === "success") {
        setIsAuthenticated(true);
      }
    } catch (err) {
      console.error("OIDC login failed:", err);

      setError(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    const user = await oidcWebClient.user();

    if (user) {
      await user.logout();
    }

    setIsAuthenticated(false);
  };

  return {
    isAuthenticated,
    isLoading,
    error,
    signIn,
    signOut,
  };
}
