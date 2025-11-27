const { NextFederationPlugin } = require("@module-federation/nextjs-mf");
const withImages = require("next-images");


const nextConfig = withImages({
  staticPageGenerationTimeout: 1000,
  output: "standalone",
  compress: false,
  //* Note: Please comment the below line if you are building and running(npm run start) application for local
  basePath:
    process.env.NODE_ENV === "development" ? "" : "/_guided-sales",
    images: {
      remotePatterns: [
        {
          protocol: 'https',
          hostname: '**',
          port: '',
          pathname: '/**',
        }
      ],
    },
  webpack(config, options) {

    const { isServer } = options;
    config.plugins.push(
      new NextFederationPlugin({
        name: 'guidedSales',
        filename: 'static/chunks/remoteEntry.js',
        exposes: {
          "./guidedSalesContainer": "./src/components/guided-sales-azure/index.tsx"
        },
        remotes: {
          Host: `host@${process.env.NEXT_PUBLIC_APP_HOST}/_next/static/${
            isServer ? "ssr" : "chunks"
          }/remoteEntry.js`,
        },
        shared: {
          "axios": { singleton: true, requiredVersion: "^1.12.2" },
          "@mui/material": { singleton: true, requiredVersion: "^5.18.0" },
        },
      })
    )

    config.module.rules.push({
      test: /\.(ts)x?$/, // Just `tsx?` file only
      use: [
        {
          loader: "ts-loader",
          options: {
            transpileOnly: true,
            experimentalWatchApi: true,
            onlyCompileBundledFiles: true,
          },
        },
      ],
    });
    return config;
  }
})

module.exports = nextConfig
