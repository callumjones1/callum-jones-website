import { BASE_PATH } from './lib/base-path.js'

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: BASE_PATH,
  images: {
    loader: 'custom',
    loaderFile: './lib/image-loader.js',
  },
}

export default nextConfig
