const NextFederationPlugin = require("@module-federation/nextjs-mf");
const withImages = require("next-images");

module.exports = withImages({
  staticPageGenerationTimeout: 1000,
  output: "standalone",
  compress: false,
  experimental: { esmExternals: "loose" },
  //* Note: Please comment the below line if you are building and running(npm run start) application for local
  basePath: process.env.NODE_ENV === "development" ? "" : "/_patient",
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
        name: "patient",
        filename: "static/chunks/remoteEntry.js",
        exposes: {
          "./Home": "./src/components/common/patientTabPanel/index",
          "./PatientTabPanel":
            "./src/components/common/patientTabPanel/PatientTabPanel",
          "./PatientInformation":
            "./src/components/demographics/information/index",
          "./MyAccountMenu":
            "./src/components/account/myAccountMenu/MyAccountMenu",
          "./MyAccountProfile":
            "./src/components/account/myAccountProfile/MyAccountProfile",
          "./MyAccountAppointments":
            "./src/components/account/myAccountAppointments/MyAccountAppointments",
          "./MyAccount": "./src/components/account/MyAccount",
          "./JobSheet": "./src/components/patientOrder/orderJobSheet/JobSheet",
          "./AllJobSheet":
            "./src/components/patientOrder/orderJobSheet/AllJobSheet.tsx",
          "./PaperCaptureUploadModal":
            "./src/components/common/paperCaptureUploadModal/PaperCaptureUploadModal",
          "./OrderHistoryReceipt":
            "./src/components/account/myAccountOrderHistory/OrderHistoryReceipt",
          "./RemakeExchange":
            "./src/components/patientOrder/productOrder/exchangeMenu/remakeExchange",
          "./AddNewPrescriptionModal":
            "./src/components/patientRx/addNewRxPrescriptionModal/AddNewRxPrescriptionModal.tsx",
          "./ContactRxPrescriptionModal":
            "./src/components/patientRx/addNewRxPrescriptionModal/ContactRxPrescriptionModal.tsx",
          "./WarrantyOrder":
            "./src/components/patientOrder/productOrder/warrantyMenu/index",
          "./EnterInsuranceForm":
            "./src/components/patientInsurance/addInsurance/enterInsurancePlanInformation/EnterInsurancePlanInformationForm.tsx",
          "./PaymentModal": "./src/components/paymentsModal/index.tsx",
          "./RefundModal": "./src/components/refundModal/index.tsx",
          "./AlertModal":
            "./src/components/patientOverview/userCard/UserCardModal/AlertModal.tsx",
          "./ContactRemakeExchangeModal":
            "./src/components/patientOrder/productOrder/ContactRemakeExchangeModal/ContactRemakeExchangeModal.tsx",
          "./PaperCaptureModal":
            "./src/components/PatientPaperCapture/PaperCaptureModal/PaperCaptureModal.tsx",
          "./pdfImagePreview":
            "./src/components/common/pdfImagePreview/index.tsx",
        },
        remotes: {
          host: `host@${process.env.NEXT_PUBLIC_APP_HOST}/_next/static/${isServer ? "ssr" : "chunks"
            }/remoteEntry.js`,
          order: `order@${process.env.NEXT_PUBLIC_APP_ORDER}/_next/static/${isServer ? "ssr" : "chunks"
            }/remoteEntry.js`,
          intake: `intake@${process.env.NEXT_PUBLIC_APP_INTAKE}/_next/static/${isServer ? "ssr" : "chunks"
            }/remoteEntry.js`,
          managedCare: `managedCare@${process.env.NEXT_PUBLIC_APP_MANAGEDCARE
            }/_next/static/${isServer ? "ssr" : "chunks"}/remoteEntry.js`,
          OperationCommand: `operationCommand@${process.env.NEXT_PUBLIC_APP_OPERATIONCOMMAND
            }/_next/static/${isServer ? "ssr" : "chunks"}/remoteEntry.js`,
        },
        shared: {
          "axios": { singleton: true, requiredVersion: "^1.12.2" },
          "@mui/material": { singleton: true, requiredVersion: "^5.18.0" },
        },
      }),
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
    config.resolve.alias.canvas = false;
    return config;
  },
});
