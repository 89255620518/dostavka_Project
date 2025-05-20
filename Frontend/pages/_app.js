// pages/_app.tsx
import "../styles/globals.css";
import { Provider } from "react-redux";
import { store } from "../redux/store";
import { useEffect } from "react";
import { useRouter } from "next/router";
import appService from "../api/apiNode";

function MyApp({ Component, pageProps }) {
  const router = useRouter();
  useEffect(() => {
    const checkAuth = async () => {
      const tokenDataStr = localStorage.getItem("tokenData");
      if (!tokenDataStr) return;

      const tokenData = JSON.parse(tokenDataStr);
      const now = Date.now();

      // Если refresh token истек
      if (now >= tokenData.refreshTokenExpires) {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("user");
        localStorage.removeItem("tokenData");
        router.push("/login");
        return;
      }

      // Если access token истек, но refresh token еще действителен
      if (now >= tokenData.accessTokenExpires) {
        try {
          const refreshToken = localStorage.getItem("refreshToken");
          if (!refreshToken) throw new Error("No refresh token");

          const response = await appService.refreshToken(refreshToken);

          localStorage.setItem("accessToken", response.accessToken);
          localStorage.setItem("refreshToken", response.refreshToken);

          const newTokenData = {
            accessToken: response.accessToken,
            refreshToken: response.refreshToken,
            accessTokenExpires: Date.now() + 15 * 60 * 1000,
            refreshTokenExpires: Date.now() + 15 * 24 * 60 * 60 * 1000,
          };
          localStorage.setItem("tokenData", JSON.stringify(newTokenData));
        } catch (error) {
          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");
          localStorage.removeItem("user");
          localStorage.removeItem("tokenData");
          router.push("/login");
        }
      }
    };

    checkAuth();
  }, [router]);

  return (
    <Provider store={store}>
      <div className='global'>
        <Component {...pageProps} />
      </div>
    </Provider>
  );
}

export default MyApp;