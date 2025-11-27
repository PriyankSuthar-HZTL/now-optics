import {
  CONTACT_LENS_REBATES_BREADCRUMB_LINKS,
  CONTACT_LENS_REBATES_TABS,
} from "@/constants/contactLensRebates.constants";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";
import dynamic from "next/dynamic";
import { FunctionComponent, useEffect, useState } from "react";
import style from "./contactLensRebates.module.scss";
import { Box, Tab, Tabs } from "@mui/material";
import { TabPanelProps } from "@/types/Store.types";
import Manufacturer from "./manufacturerTab/manufacturer";
import AvailableRebates from "./availableRebatesTab/availableRebates";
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

const ContactLensRebatesSetup = () => {
  const { tabs, page } = usePermission({
    TABS: Permission.CONTACT_LENS_REBATE_SETUP.TABS,
    PAGE: Permission.CONTACT_LENS_REBATE_SETUP.PAGE,
  });
  const [manufacturerTab, availabeRebateTab] = tabs;
  const [tabPermission, setTabPermission] = useState({
    manufacturerTab,
    availabeRebateTab,
  });

  const loading = useAxiosLoader();
  const [tabValue, setTabValue] = useState(0);
  const handleChange = (newValue: number) => {
    setTabValue(newValue);
  };

  const updateDefaultTab = () => {
    if (manufacturerTab) {
      handleChange(0);
    } else if (availabeRebateTab) {
      handleChange(1);
    }
  };

  useEffect(() => {
    updateDefaultTab();
  }, []);
  
  const getAvailableTabs = () =>
    CONTACT_LENS_REBATES_TABS.filter(
      (tab) => (tabPermission as any)[tab.permissionKey]
    );

  return (
    <div>
      <BackdropLoader openLoader={loading} />
      <Breadcrumb links={CONTACT_LENS_REBATES_BREADCRUMB_LINKS} />
      <div className={style.contactLensRebateWrapper}>
        <div className={`cardSection ${style.tabBar}`}>
          <Tabs
            value={tabValue}
            onChange={(event, newValue) => {
              setTabValue(newValue);
            }}
            aria-label="Contact Lens Rebate Tabs"
            TabIndicatorProps={{}}
            classes={{
              indicator: style.active,
              scroller: style.tabScroller,
              scrollButtons: style.scrollButton,
            }}
            data-testid="contact-lens-rebate-tab-panel"
          >
            {getAvailableTabs().map((tab, index) => (
              <Tab
                key={index}
                label={tab.label}
                className={style.tabItems}
                classes={{ selected: style.activeColor }}
                value={tab.tabIndex}
              />
            ))}
          </Tabs>
          <TabPanel value={tabValue} index={0}>
            <Manufacturer />
          </TabPanel>
          <TabPanel value={tabValue} index={1}>
            <AvailableRebates />
          </TabPanel>
        </div>
      </div>
    </div>
  );
};
export default ContactLensRebatesSetup;
