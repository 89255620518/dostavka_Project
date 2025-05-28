module.exports = {
  reactStrictMode: true,
  compiler: {
    emotion: true, // Включаем поддержку Emotion
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@mui/styled-engine': '@mui/styled-engine-sc'
    }
    return config
  }
}