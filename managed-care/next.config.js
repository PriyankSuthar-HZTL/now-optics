const NextFederationPlugin = require("@module-federation/nextjs-mf");
const withImages = require("next-images");

module.exports = {
  staticPageGenerationTimeout: 1000,
  output: "standalone",
  compress: false,
  //* Note: Please comment the below line if you are building and running(npm run start) application for local
  basePath: process.env.NODE_ENV === "development" ? "" : "/_managed-care",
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
        name: "managedCare",
        filename: "static/chunks/remoteEntry.js",
        exposes: {
          "./InsuranceCarriers": "./src/components/InsuranceCarriers/index",
          "./Rule": "./src/components/Rule/index",
          "./InsurancePlans": "./src/components/InsurancePlans/index",
          "./BenefitSheet": "./src/components/BenefitSheet/index",
          "./BillingClaimStatus": "./src/components/BillingClaimStatus/index",
          "./InsuranceCarrierCredentials":
            "./src/components/InsuranceCarrierCredentials/index",
          "./CptCodeMapping":
            "./src/components/CptCodeMapping/CptCodeMapping",
          "./CptCodeAndProductType":
            "./src/components/CptCodeAndProductType/index",
          "./Claims": "./src/components/Claims/index",
          "./ClaimHcfaPdfViewer":
            "./src/components/Claims/ClaimHcfaPdfViewer/index",
          "./BenefitSheetDetails":
            "./src/components/BenefitSheet/BenefitSheetDetails/BenefitSheetDetails",
        },
        remotes: {
          host: `host@${
            process.env.NEXT_PUBLIC_APP_HOST
          }/_next/static/${isServer ? "ssr" : "chunks"}/remoteEntry.js`,
          patient: `patient@${
            process.env.NEXT_PUBLIC_APP_PATIENT
          }/_next/static/${isServer ? "ssr" : "chunks"}/remoteEntry.js`,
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
}
