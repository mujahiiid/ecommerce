const path = require('path')

/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    dirs: ['src', 'app'],
  },
  reactStrictMode: true,
  outputFileTracingRoot: path.join(__dirname),
}

module.exports = nextConfig
