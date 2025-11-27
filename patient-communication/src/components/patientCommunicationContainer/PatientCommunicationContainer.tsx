import React, { FunctionComponent } from "react";
import dynamic from "next/dynamic";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import MyAccount from "../myAccount/MyAccount";
import Scheduling from "../scheduling/Scheduling";
import Demographic from "../demographic/Demographic";
import OrderCommunication from "../orderCommunication/OrderCommunication";
import BasicTabs from "../common/tab/BasicTab";
import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";
import styles from "./PatientCommunicationContainer.module.scss";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { SnackBarProvider } from "@/contexts/SnackbarContext";
import usePermission from "@root/host/src/hooks/usePermission";
import { Permission } from "@/constants/patient-communication-permission.constant";
import RxRenewal from "../rxRenewal/RxRenewal";
import CCPARequests from "../ccpaRequests";
import StantonAccess from "../stantonAccess/StantonAccess";
import EasyReorder from "../easyReorder/EasyReorder";
const Breadcrumb = dynamic(() => import("Host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

const BackdropLoader = dynamic(() => import("Host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;
let PatientTabs = [
  { label: "My Account", index: 0, renderComponent: MyAccount },
  {
    label: "Contact Information",
    index: 1,
    renderComponent: Demographic,
  },
  {
    label: "Order",
    index: 2,
    renderComponent: OrderCommunication,
  },
  {
    label: "Reorder",
    index: 3,
    renderComponent: EasyReorder,
  },
  {
    label: "Scheduling",
    index: 4,
    renderComponent: Scheduling,
  },
  {
    label: "CCPA Requests",
    index: 5,
    renderComponent: CCPARequests,
  },
  {
    label: "Rx Renewal",
    index: 6,
    renderComponent: RxRenewal,
  },
  {
    label: "Stanton Access",
    index: 7,
    renderComponent: StantonAccess,
  },
];
// INFO : This is a temporary  to show/hide the reorder tab from the patient communication page.
if (process.env.NEXT_PUBLIC_EASY_REORDER_ENABLE === "false") {
  PatientTabs = PatientTabs.filter((tab) => tab.label !== "Reorder");
}

function PatientCommunicationContainer() {
  const loading = useAxiosLoader();
  const { tabs, page } = usePermission({
    TABS: Permission.PATIENT_COMMUNICATION.TABS,
    PAGE: Permission.PATIENT_COMMUNICATION.PAGE,
  });

  const getTabs = () => {
    const tabsToShow = PatientTabs.filter((tab, i) => tabs[i]);
    return tabsToShow;
  };

  return (
    <>
      <SnackBarProvider>
        <BackdropLoader openLoader={loading} />
        <div className={styles.patientCommunicatiionPage}>
          <Breadcrumb
            links={[
              { label: "Home", href: "" },
              { label: "Patient Communication", href: "" },
            ]}
          />
          <Box className={styles.patientCommunicatiionWrapper}>
            <Box>
              <Typography className="iris_table_heading" component={"h2"}>
                Patient Communication
              </Typography>
            </Box>
            <Box>
              <BasicTabs
                initialValue={getTabs()[0]?.index}
                allTabs={getTabs()}
              />
            </Box>
          </Box>
        </div>
      </SnackBarProvider>
    </>
  );
}

export default PatientCommunicationContainer;
