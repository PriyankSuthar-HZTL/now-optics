import dynamic from "next/dynamic";
import React, { FunctionComponent } from "react";

import { Box, Tabs, Tab } from "@mui/material";

import style from "./VirtualOptician.module.scss";

import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";

import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";
import { TabPanelProps } from "@/types/packingSlip.types";
import {
  LINKS,
  virtualOpticianTab,
  MeasurementVerificationHeaders,
  PendingDispenseVerificationHeaders,
  CompleteOdersHeaders,
} from "@/constants/virtualOptician.constants";
import MeasurementVerfication from "./MeasurementVerfication";
import PendingDispenseVerification from "./PendingDispenseVerification";
import CompletedOrders from "./CompletedOrders";
import usePermission from "@root/host/src/hooks/usePermission";
import { Permission } from "@/constants/virtulaOptician-permission.constants";

const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

// a11yProps stands for accessibility props
function accessibilityProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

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

const VirtualOptician = () => {
  const { tabs, page } = usePermission({
    TABS: Permission.TABS,
    PAGE: Permission.PAGE,
  });

  const [measuremntTab, pendingDispensedTab, completedOrderTab] = tabs;
  const [tabPermission, setTabPermission] = React.useState({
    measuremntTab,
    pendingDispensedTab,
    completedOrderTab,
  });

  const [value, setValue] = React.useState(0);

  const handleChange = (newValue: number) => {
    setValue(newValue);
  };

  const updateDefaultTab = () => {
    if (measuremntTab) handleChange(0);
    else if (pendingDispensedTab) handleChange(1);
    else if (completedOrderTab) handleChange(2);
  };

  React.useEffect(() => {
    updateDefaultTab();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getAvailableTabs = () =>
    virtualOpticianTab.filter(
      (tab) => (tabPermission as any)[tab.permissionKey]
    );

  return (
    <SnackBarProvider>
      {page && (
        <div className={style.mainBox}>
          <Box sx={{ marginLeft: "-20px" }}>
            <Breadcrumb links={LINKS} />
          </Box>
          <div className={style.masterTabContainer}>
            <Box sx={{ width: "100%" }} className={`cardSection ${style.tabBar}`}>
              <Box>
                <Tabs
                  value={value}
                  onChange={(event, value) => {
                    handleChange(value);
                  }}
                  classes={{
                    indicator: style.active,
                    scroller: style.tabScroller,
                    scrollButtons: style.scrollButton,
                  }}
                  variant="scrollable"
                  scrollButtons="auto"
                >
                  {getAvailableTabs().map((tabInfo, index) => (
                    <Tab
                      label={tabInfo.tabLabel}
                      {...accessibilityProps(index)}
                      key={tabInfo.tabIndex}
                      className={style.tabItems}
                      classes={{ selected: style.activeColor }}
                    />
                  ))}
                </Tabs>
              </Box>
              <TabPanel value={value} index={0}>
                <MeasurementVerfication
                  tab={virtualOpticianTab[0].tabLabel}
                  tabHeader={MeasurementVerificationHeaders}
                />
              </TabPanel>
              <TabPanel value={value} index={1}>
                <PendingDispenseVerification
                  tab={virtualOpticianTab[1].tabLabel}
                  tabHeader={PendingDispenseVerificationHeaders}
                />
              </TabPanel>
              <TabPanel value={value} index={2}>
                <CompletedOrders
                  tab={virtualOpticianTab[2].tabLabel}
                  tabHeader={CompleteOdersHeaders}
                />
              </TabPanel>
            </Box>
          </div>
        </div>
      )}
    </SnackBarProvider>
  );
};

export default VirtualOptician;
