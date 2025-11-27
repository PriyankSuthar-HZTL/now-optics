import * as React from "react";
import dynamic from "next/dynamic";
import { Tabs, Tab } from "@mui/material";
import Box from "@mui/material/Box";
import style from "./StoreTabPanel.module.scss";
import { TabItems } from "@/constants/store.constants";
import { TabPanelProps } from "@/types/Store.types";
import "../../../../../assets/styles/globals.scss";
import Store from "@/components/store-setup/store/Store";
import Device from "@/components/store-setup/device/Device";
import Brand from "@/components/store-setup/brand/Brand";
import MarketingDma from "@/components/store-setup/marketing-dma/MarketingDma";
import StoreDistrict from "@/components/store-setup/store-district/StoreDistrict";
import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";
import { FunctionComponent } from "react";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import { links } from "@/constants/store.constants";
import usePermission from "@root/host/src/hooks/usePermission";
import { Permission } from "@/constants/setup-permission.constant";

const Breadcrumb = dynamic(() => import("Host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

const BackdropLoader = dynamic(() => import("Host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      className={style.tabPanel}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }} className={style.tabItem}>
          <>{children}</>
        </Box>
      )}
    </div>
  );
}

// a11yProps stands for accessibility props
function accessibilityProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function StoreTabPanel({ env } : { env: { [key: string]: string | undefined; } | null}) {
  const { tabs, page } = usePermission({
    TABS: Permission.STORE_SETUP.TABS,
    PAGE: Permission.STORE_SETUP.PAGE,
  });
  const [
    storeTab,
    storeBrandTab,
    storeDMATab,
    storeDistrictTab,
    storeDeviceTab,
  ] = tabs;
  const [tabPermission, setTabPermission] = React.useState({
    storeTab,
    storeBrandTab,
    storeDMATab,
    storeDistrictTab,
    storeDeviceTab,
  });
  const [value, setValue] = React.useState(0);
  const loading = useAxiosLoader();
  const handleChange = (newValue: number) => {
    setValue(newValue);
  };

  const updateDefaultTab = () => {
    if (storeTab) {
      handleChange(0);
    } else if (storeBrandTab) {
      handleChange(1);
    } else if (storeDMATab) {
      handleChange(2);
    } else if (storeDistrictTab) {
      handleChange(3);
    } else if (storeDeviceTab) {
      handleChange(4);
    }
  };

  React.useEffect(() => {
    updateDefaultTab();
  }, []);

  const getAvailableTabs = () =>
    TabItems.filter((tab) => (tabPermission as any)[tab.permissionKey]);

  return (
    <SnackBarProvider>
      <BackdropLoader openLoader={loading} />
      <Breadcrumb links={links} />
      <div className={style.storeTabContainer}>
        <Box sx={{ width: "100%" }} className={`cardSection ${style.tabBar}`}>
          <Box>
            <Tabs
              value={value}
              onChange={(event, value) => {
                handleChange(value);
              }}
              aria-label="Store Tabs"
              TabIndicatorProps={{}}
              classes={{
                indicator: style.active,
                scroller: style.tabScroller,
                scrollButtons: style.scrollButton,
              }}
              data-testid="store-tab-panel"
            >
              {getAvailableTabs().map((tabInfo, index) => (
                <Tab
                  label={tabInfo.tabLabel}
                  {...accessibilityProps(index)}
                  key={tabInfo.tabIndex}
                  className={style.tabItems}
                  classes={{ selected: style.activeColor }}
                  value={tabInfo.tabIndex}
                />
              ))}
            </Tabs>
          </Box>

          <TabPanel value={value} index={0}>
            <Store env={env}/>
          </TabPanel>
          <TabPanel value={value} index={1}>
            <Brand />
          </TabPanel>
          <TabPanel value={value} index={2}>
            <MarketingDma />
          </TabPanel>
          <TabPanel value={value} index={3}>
            <StoreDistrict />
          </TabPanel>
          <TabPanel value={value} index={4}>
            <Device />
          </TabPanel>
        </Box>
      </div>
    </SnackBarProvider>
  );
}
