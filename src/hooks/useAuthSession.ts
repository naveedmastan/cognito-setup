import { useEffect } from "react";
import { Auth } from "aws-amplify";
import { useAuthStore } from "../store/authStore";

export const useAuthSession = () => {
  const { setTokens, logout } = useAuthStore();
  useEffect(() => {
    let refreshInterval, idleTimeout;
    const IDLE_LIMIT = 15*60*1000;
    const refreshToken = async () => {
      try {
        const session = await Auth.currentSession();
        setTokens({
          accessToken: session.getAccessToken().getJwtToken(),
          idToken: session.getIdToken().getJwtToken(),
          refreshToken: session.getRefreshToken().getToken(),
        });
      } catch { logout(); }
    };
    const resetIdle = () => { clearTimeout(idleTimeout); idleTimeout = setTimeout(() => logout(), IDLE_LIMIT); };
    window.addEventListener("mousemove", resetIdle); window.addEventListener("keydown", resetIdle);
    refreshToken(); refreshInterval = setInterval(refreshToken, 10*60*1000); resetIdle();
    return () => { clearInterval(refreshInterval); clearTimeout(idleTimeout); window.removeEventListener("mousemove", resetIdle); window.removeEventListener("keydown", resetIdle); };
  }, [setTokens, logout]);
};