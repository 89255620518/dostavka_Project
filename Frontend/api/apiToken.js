import appService from './apiNode.js';

export const setTokens = (accessToken, refreshToken) => {
  const tokenData = {
    accessToken,
    refreshToken,
    accessTokenExpires: Date.now() + 15 * 60 * 1000, // 15 минут
    refreshTokenExpires: Date.now() + 15 * 24 * 60 * 60 * 1000, // 15 дней
  };
  localStorage.setItem('tokenData', JSON.stringify(tokenData));
};

export const getAccessToken = () => {
  const tokenDataStr = localStorage.getItem('tokenData');
  if (!tokenDataStr) return null;
  
  const tokenData = JSON.parse(tokenDataStr);
  return tokenData.accessToken;
};

export const getRefreshToken = () => {
  const tokenDataStr = localStorage.getItem('tokenData');
  if (!tokenDataStr) return null;
  
  const tokenData = JSON.parse(tokenDataStr);
  return tokenData.refreshToken;
};

export const isAccessTokenExpired = () => {
  const tokenDataStr = localStorage.getItem('tokenData');
  if (!tokenDataStr) return true;
  
  const tokenData = JSON.parse(tokenDataStr);
  return Date.now() > tokenData.accessTokenExpires;
};

export const isRefreshTokenExpired = () => {
  const tokenDataStr = localStorage.getItem('tokenData');
  if (!tokenDataStr) return true;
  
  const tokenData = JSON.parse(tokenDataStr);
  return Date.now() > tokenData.refreshTokenExpires;
};

export const refreshTokens = async () => {
  const refreshToken = getRefreshToken();
  if (!refreshToken || isRefreshTokenExpired()) return false;

  try {
    const response = await appService.refreshToken(refreshToken);
    setTokens(response.accessToken, response.refreshToken || refreshToken);
    return true;
  } catch (error) {
    logout();
    return false;
  }
};

export const logout = () => {
  localStorage.removeItem('tokenData');
  localStorage.removeItem('user');
  stopTokenCheck();
};

let tokenCheckInterval = null;

export const startTokenCheck = () => {
  if (tokenCheckInterval) clearInterval(tokenCheckInterval);
  
  tokenCheckInterval = setInterval(async () => {
    if (isAccessTokenExpired() && !(await refreshTokens())) {
      logout();
      window.location.href = '/login';
    }
  }, 60 * 1000); // Проверка каждую минуту
};

export const stopTokenCheck = () => {
  if (tokenCheckInterval) {
    clearInterval(tokenCheckInterval);
    tokenCheckInterval = null;
  }
};