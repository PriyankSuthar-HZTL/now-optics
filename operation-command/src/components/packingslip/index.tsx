import { Permission } from "@/constants/OperationComandCenter-permission.constants";
import { PackingSlipTabs } from "@/constants/packingslip.constants";
import { CdcContext } from "@/context/CdcContext";
import { SessionContext } from "@/context/SessionContext";
import { SnackBarProvider } from "@/context/SnackbarContext";
import { StoreContext } from "@/context/StoreContext";
import useApiLoader from "@/hooks/useApiLoader";
import {
  CDCContextType,
  StoreDetails,
  TabPanelProps,
} from "@/types/packingSlip.types";
import { a11yProps } from "@/utils/utils";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import { AppEvents } from "@root/host/src/constants/common.constants";
import usePermission from "@root/host/src/hooks/usePermission";
import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";
import { getDetails } from "@root/host/src/utils/getSessionData";
import dynamic from "next/dynamic";
import { FunctionComponent, SyntheticEvent, useEffect, useState } from "react";
import ActivePackingSlip from "../activepackingslip";
import PackingSlipHistory from "../packingsliphistory";
import styles from "./PackingSlip.module.scss";
const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

function PackingSlipTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`packingslip-tabpanel-${index}`}
      aria-labelledby={`packingslip-tab-${index}`}
      {...other}
    >
      {value === index && <div> {children}</div>}
    </div>
  );
}

const PackingSlip = () => {
  const loading = useApiLoader();
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (_event: SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const { tabs, page } = usePermission({
    TABS: [],
    PAGE: Permission.OPERATION_COMMAND_CENTER.TABS,
  });

  return (
    page && (
      <SnackBarProvider>
        <BackdropLoader openLoader={loading} />
        <div className={styles.packingSlipContainer}>
          <Breadcrumb
            links={[
              { label: "Home", href: "/" },
              {
                label: "Operation Command Center",
                href: "/operations/operation-command-center",
              },
              {
                label: "Packing Slip",
                href: "/operations/operation-command-center/packingslip",
              },
            ]}
          />
          <div className="cardSection">
            <Tabs
              value={tabValue}
              onChange={handleTabChange}
              aria-label="packing slip tabs"
              classes={{
                indicator: styles.activeTab,
                scroller: styles.tabScroller,
              }}
            >
              {PackingSlipTabs.map((tab, index) => (
                <Tab
                  key={index}
                  label={tab}
                  {...a11yProps(index)}
                  classes={{
                    root: styles.tabRoot,
                    selected: styles.selectedTab,
                  }}
                />
              ))}
            </Tabs>
            <PackingSlipTabPanel value={tabValue} index={0}>
              <ActivePackingSlip />
            </PackingSlipTabPanel>
            <PackingSlipTabPanel value={tabValue} index={1}>
              <PackingSlipHistory />
            </PackingSlipTabPanel>
          </div>
        </div>
      </SnackBarProvider>
    )
  );
};

export default function PackingSlipRoot() {
  const [session, setSession] = useState(null);
  const [storeDetails, setStoreDetails] = useState<StoreDetails | null>(null);

  const [cdcData, setCdcData] = useState<CDCContextType>({
    isCDCUser: false,
  });

  const fetchSession = async () => {
    const session = await getDetails();
    setSession(session);
  };

  useEffect(() => {
    fetchSession();
    updateStoreDetails();
  }, []);

  useEffect(() => {
    window.addEventListener(AppEvents.STORE_CHANGE, () => {
      updateStoreDetails();
    });

    return () => {
      window.removeEventListener(AppEvents.STORE_CHANGE, () => {});
    };
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const isCDCUser = localStorage.getItem("isCDCUser");
      setCdcData({
        isCDCUser:
          isCDCUser === null ? false : isCDCUser === "1" ? true : false,
      });
    }
  }, [typeof window !== "undefined" && localStorage.getItem("isCDCUser")]);

  const updateStoreDetails = () => {
    const storeDetails = localStorage.getItem("selectedStore");
    if (storeDetails) {
      setStoreDetails(JSON.parse(storeDetails));
    }
  };

  return (
    <SnackBarProvider>
      <SessionContext.Provider value={session}>
        <StoreContext.Provider value={storeDetails}>
          <CdcContext.Provider value={cdcData}>
              <PackingSlip />
          </CdcContext.Provider>
        </StoreContext.Provider>
      </SessionContext.Provider>
    </SnackBarProvider>
  );
}
