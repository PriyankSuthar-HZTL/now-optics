const { NextFederationPlugin } = require("@module-federation/nextjs-mf");
const withImages = require("next-images");

module.exports = withImages({
  staticPageGenerationTimeout: 1000,
  output: "standalone",
  compress: false,
  //* Note: Please comment the below line if you are building and running(npm run start) application for local
  basePath: process.env.NODE_ENV === "development" ? "" : "/_appointments",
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
  transpilePackages: [],
  webpack(config, options) {
    const { isServer } = options;
    config.plugins.push(
      new NextFederationPlugin({
        name: "appointments",
        filename: "static/chunks/remoteEntry.js",
        exposes: {
          "./Appointments": "./src/components/appointments/Appointments.tsx",
          "./DoctorScheduler":
            "./src/components/doctorScheduler/DoctorScheduler.tsx",
          "./WalkIn": "./src/components/walkIn/BookEyeExamSteps.tsx",
          "./SelfCheckIn": "./src/components/selfCheckIn/TabletCheckIn.tsx",
          "./RingCentralPopUp":
            "./src/components/ring-central/RingCentralPopUp.tsx",
          "./RingCentralCallNotification":
            "./src/components/ring-central/RingCentralCallNotificationStack.tsx",
        },
        remotes: {
          host: `host@${process.env.NEXT_PUBLIC_APP_HOST}/_next/static/${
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
