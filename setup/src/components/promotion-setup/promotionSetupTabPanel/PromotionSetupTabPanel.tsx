import * as React from "react";
import dynamic from "next/dynamic";
import { Tabs, Tab } from "@mui/material";
import Box from "@mui/material/Box";
import { TabItems } from "@/constants/PromotionSetup.constants";
import { TabPanelProps } from "@/types/PromotionSetup.types";
import "../../../../../assets/styles/globals.scss";
import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";
import { FunctionComponent } from "react";
import style from "./PromotionSetupTabPanel.module.scss";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import { links } from "@/constants/PromotionSetup.constants";
import usePermission from "@root/host/src/hooks/usePermission";
import { Permission } from "@/constants/promotion-permission.constants";
import Promotions from "../Promotions/Promotions";
import LoyaltyClubSetup from "../LoyaltyClubSetup/LoyaltyClubSetup";
import WarrantySetup from "../WarrantySetup/WarrantySetup";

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

function accessibilityProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function PromotionSetupTabPanel() {
  const { tabs, page } = usePermission({
    TABS: Permission.PROMOTION_SETUP.TABS,
    PAGE: Permission.PROMOTION_SETUP.PAGE,
  });
  const [promotionTab, loyaltyClubSetupTab, warrantySetup] = tabs;
  const [tabPermission, setTabPermission] = React.useState({
    promotionTab,
    loyaltyClubSetupTab,
    warrantySetup,
  });
  const [value, setValue] = React.useState(0);
  const loading = useAxiosLoader();
  const handleChange = (newValue: number) => {
    setValue(newValue);
  };

  const updateDefaultTab = () => {
    if (promotionTab) handleChange(0);
    else if (loyaltyClubSetupTab) handleChange(1);
    else if (warrantySetup) handleChange(2);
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
      <div className={style.promotionSetupTabContainer}>
        <Box className={`cardSection ${style.tabBar}`}>
          <Box>
            <Tabs
              value={value}
              onChange={(event, value) => {
                handleChange(value);
              }}
              aria-label="Promotion Setup Tabs"
              TabIndicatorProps={{}}
              classes={{
                indicator: style.active,
                scroller: style.tabScroller,
                scrollButtons: style.scrollButton,
              }}
              data-testid="promotion-setup-tab-panel"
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
            <Promotions />
          </TabPanel>
          <TabPanel value={value} index={1}>
            <LoyaltyClubSetup />
          </TabPanel>
          <TabPanel value={value} index={2}>
            <WarrantySetup />
          </TabPanel>
        </Box>
      </div>
    </SnackBarProvider>
  );
}
