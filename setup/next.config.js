const NextFederationPlugin  = require("@module-federation/nextjs-mf");
const withImages = require("next-images");
module.exports = withImages({
  staticPageGenerationTimeout: 1000,
  output: "standalone",
  compress: false,
  //* Note: Please comment the below line if you are building and running(npm run start) application for local
  basePath: process.env.NODE_ENV === "development" ? "" : "/_setup",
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
        name: "setup",
        filename: "static/chunks/remoteEntry.js",
        exposes: {
          "./UserTabPanel": "./src/components/common/userTabPanel/UserTabPanel",
          "./Store": "./src/components/common/storeTabPanel/StoreTabPanel",
          "./UserRole": "./src/components/user-role/UserRole/UserRole",
          "./DCSetup": "./src/components/distribution-center/DCSetup",
          "./StoreDetailsSetup":
            "./src/components/storeDetails-setup/StoreDetailsSetup.tsx",
          "./SchedulerSetup": "./src/components/scheduler/SchedulerSetup.tsx",
          "./MasterSetup": "./src/components/master-setup/MasterSetup.tsx",
          "./Import": "./src/components/import/ImportSetup.tsx",
          "./ContactLensRebates":
            "./src/components/contactLens-rebates/index.tsx",
          "./Order": "./src/components/order/OrderSetup.tsx",
          "./Promotion": "./src/components/promotion-setup/PromotionSetup.tsx",
        },
        remotes: {
          Home: `home@${process.env.NEXT_PUBLIC_APP_HOME}/_next/static/${
            isServer ? "ssr" : "chunks"
          }/remoteEntry.js`,
          Host: `host@${process.env.NEXT_PUBLIC_APP_HOST}/_next/static/${
            isServer ? "ssr" : "chunks"
          }/remoteEntry.js`,
        },
        shared: {
          "axios": { singleton: true, requiredVersion: "^1.12.2" },
          "@mui/material": { singleton: true, requiredVersion: "^5.18.0" },
        },
      })
    );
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
  },
});
