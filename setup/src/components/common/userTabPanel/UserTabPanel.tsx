import * as React from "react";
import { Tabs, Tab } from "@mui/material";
import Box from "@mui/material/Box";
import style from "./UserTabPanel.module.scss";
import { TabItems } from "@/constants/user.constants";
import { TabPanelProps } from "@/types/Store.types";
import "../../../../../assets/styles/globals.scss";
import UserSetup from "@/components/user-setup/UserSetup";
import dynamic from "next/dynamic";
import { FunctionComponent } from "react";
import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import { links } from "@/constants/user.constants";
import UserRoleTabPannel from "@/components/user-role/UserRole/UserRole";
import UserType from "@/components/user-type/UserType";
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

export default function UserTabPanel() {
  const [value, setValue] = React.useState(0);
  const loading = useAxiosLoader();

  const { page, tabs } = usePermission({
    TABS: Permission.USER_SETUP.TABS,
    PAGE: Permission.USER_SETUP.PAGE,
  });

  const [userTab, userTypeTab, userRoleTab] = tabs;

  const [tabPermission, setTabPermission] = React.useState({
    userTab,
    userTypeTab,
    userRoleTab,
  });

  const handleChange = (newValue: number) => {
    setValue(newValue);
  };

  const updateDefaultTab = () => {
    if (userTab) {
      handleChange(0);
    } else if (userTypeTab) {
      handleChange(1);
    } else if (userRoleTab) {
      handleChange(2);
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
              onChange={(event: React.SyntheticEvent, newValue: number) => {
                handleChange(newValue);
              }}
              aria-label="basic tabs example"
              TabIndicatorProps={{}}
              classes={{ indicator: style.active, scroller: style.tabScroller }}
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
            <UserSetup />
          </TabPanel>
          <TabPanel value={value} index={1}>
            <UserType />
          </TabPanel>
          <TabPanel value={value} index={2}>
            <UserRoleTabPannel tabMode={true} />
          </TabPanel>
        </Box>
      </div>
    </SnackBarProvider>
  );
}
