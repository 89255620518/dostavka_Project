module.exports = {
  reactStrictMode: true,
  images: {
    unoptimized: true, // Отключает встроенную оптимизацию (если нужно)
    domains: [
      'dostavka-pominki.ru',
      '194.58.126.63'
    ], // Разрешает загрузку изображений с вашего домена
  },
  compiler: {
    emotion: true,
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@mui/styled-engine': '@mui/styled-engine-sc'
    }
    return config
  }
}