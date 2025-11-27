const { NextFederationPlugin } = require("@module-federation/nextjs-mf");
const withImages = require("next-images");

module.exports = withImages({
  staticPageGenerationTimeout: 1000,
  output: "standalone",
  compress: false,
  //* Note: Please comment the below line if you are building and running(npm run start) application for local
  basePath: process.env.NODE_ENV === "development" ? "" : "/_order",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
        port: "",
        pathname: "/**",
      },
    ],
  },
  transpilePackages: [],
  webpack(config, options) {
    const { isServer } = options;
    config.plugins.push(
      new NextFederationPlugin({
        name: "order",
        filename: "static/chunks/remoteEntry.js",
        exposes: {
          "./Search": "./src/components/catalog/search/search.tsx",
          "./Products": "./src/components/catalog/products/products.tsx",
          "./ProductDetail": "./src/components/pdp/index.tsx",
          "./Prescription": "./src/components/prescription/Prescription.tsx",
          "./Cart": "./src/components/cart/Cart.tsx",
          "./Checkout":
            "./src/components/checkout/CheckoutProviderComponent.tsx",
          "./OrderSummary": "./src/components/orderSummary/index.tsx",
          "./JobStatus": "./src/components/jobTracking/updateStatus/index.tsx",
          "./JobHistory": "./src/components/jobTracking/jobHistory/index.tsx",
          "./StagingBinView":
            "./src/components/jobTracking/StagingBinView/index.tsx",
          "./CheckOrderStatus": "./src/components/orderStatus/index.tsx",
          "./PendingCart": "./src/components/pendingCart/PendingCart.tsx",
          "./PendingCart": "./src/components/pendingCart/PendingCart.tsx",
          "./PendingWebOrder": "./src/components/pendingWebOrder/index.tsx",
          "./PendingShipped":
            "./src/components/jobTracking/pendingShipped/index.tsx",
          "./PendingTrace":
            "./src/components/jobTracking/PendingTrace/index.tsx",
          "./JobTransfer": "./src/components/jobTracking/jobTransfer/index.tsx",
          "./JobTransferHistory":
            "./src/components/jobTracking/jobTransfer/history/index.tsx",
          "./PrescriptionLoadingView":
            "./src/components/common/selectPatientModal/prescriptionLoadingView/PrescriptionLoadingView.tsx",
          "./PrescriptionFoundView":
            "./src/components/common/selectPatientModal/prescriptionFoundView/PrescriptionFoundView.tsx",
          "./PrescriptionNotFoundView":
            "./src/components/common/selectPatientModal/prescriptionNotFoundView/PrescriptionNotFoundView.tsx",
          "./AvailableRebates": "./src/components/availableRebates/index.tsx",
          "./ContactLensCalculator":
            "./src/components/contactLensCalculator/index.tsx",
        },
        remotes: {
          patient: `patient@${
            process.env.NEXT_PUBLIC_APP_PATIENT
          }/_next/static/${isServer ? "ssr" : "chunks"}/remoteEntry.js`,
          managedCare: `managedCare@${
            process.env.NEXT_PUBLIC_APP_MANAGEDCARE
          }/_next/static/${isServer ? "ssr" : "chunks"}/remoteEntry.js`,
          host: `host@${process.env.NEXT_PUBLIC_APP_HOST}/_next/static/${
            isServer ? "ssr" : "chunks"
          }/remoteEntry.js`,
        },
        shared: {
          axios: { singleton: true, requiredVersion: "^1.12.2" },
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
