module.exports = {
  reactStrictMode: true,
  output: 'standalone', // Для production-сборки
  eslint: {
    ignoreDuringBuilds: true, // Временно отключаем ESLint
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@mui/styled-engine': '@mui/styled-engine-sc'
    }
    return config
  }
}