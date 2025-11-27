import dynamic from "next/dynamic";
import React, { FunctionComponent, useEffect, useState } from "react";

import { Box, Tabs, Tab } from "@mui/material";

import AppointmentTypeTable from "./appointmentType/AppointmentTypeTable";

import style from "./SchedulerSetup.module.scss";

import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";

import {
  schedularNotesTab,
  schedulerHeaders,
  schedulerTab,
} from "@/constants/scheduler.constant";
import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";
import { TabPanelPropsDTO, TableHeaderDTO } from "@/types/scheduler.types";
import AppointmentStatus from "./appointmentStatus/AppointmentStatusTable";
import WorkingHourTable from "./workingHour/WorkingHourTable";
import SchedulerNotes from "./schedulerNotes/SchedulerNotes";
import DoubleBookingRulesTable from "./doubleBookingRules/DoubleBookingRulesTable";
import AgeRestrictionRules from "./ageRestrictionRules/AgeRestrictionRules";
import GeneralSettingsTable from "./generalSettings/GeneralSettingsTable";
import NonWorkingHourTable from "./nonWorkingHour/NonWorkingHourTable";
import usePermission from "@root/host/src/hooks/usePermission";
import { Permission } from "@/constants/setup-permission.constant";

const Breadcrumb = dynamic(() => import("Host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

export const links = [
  { label: "Home", href: "/" },
  { label: "Scheduler setup", href: "/" },
];

// a11yProps stands for accessibility props
function accessibilityProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

function TabPanel(props: TabPanelPropsDTO) {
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

const SchedulerSetup = () => {
  const [value, setValue] = React.useState(8);
  const [tableHeader, setTableHeader] = useState<TableHeaderDTO[]>(
    schedulerHeaders[0]
  );

  const { tabs, page } = usePermission({
    TABS: Permission.SCHEDULER_SETUP.TABS,
    PAGE: Permission.SCHEDULER_SETUP.PAGE,
  });

  const [
    appointmentTypeTab,
    appointmentStatusTab,
    workingHourTab,
    nonWorkingHourTab,
    schedulerNoteTab,
    schedulerNotesCategoryTab,
    doubleBookingRuleTab,
    ageRestrictionRuleTab,
    generalSettingsTab,
  ] = tabs;

  const [tabPermission, setTabPermission] = useState({
    appointmentTypeTab,
    appointmentStatusTab,
    workingHourTab,
    nonWorkingHourTab,
    schedularNotesTabFull: schedularNotesTab || schedulerNotesCategoryTab,
    doubleBookingRuleTab,
    ageRestrictionRuleTab,
    generalSettingsTab,
  });

  const handleChange = (newValue: number) => {
    setValue(newValue);
    setTableHeader(
      schedulerHeaders[newValue] ? schedulerHeaders[newValue] : []
    );
  };

  const updateDefaultTab = () => {
    if (appointmentTypeTab) {
      handleChange(0);
    } else if (appointmentStatusTab) {
      handleChange(1);
    } else if (workingHourTab) {
      handleChange(2);
    } else if (nonWorkingHourTab) {
      handleChange(3);
    } else if (schedulerNoteTab || schedulerNotesCategoryTab) {
      handleChange(4);
    } else if (doubleBookingRuleTab) {
      handleChange(5);
    } else if (ageRestrictionRuleTab) {
      handleChange(6);
    } else if (generalSettingsTab) {
      handleChange(7);
    }
  };

  useEffect(() => {
    updateDefaultTab();
  }, []);

  const getAvailableTabs = () =>
    schedulerTab.filter((tab) => (tabPermission as any)[tab.permissionKey]);

  return (
    <SnackBarProvider>
      {page && (
        <div className={style.mainBox}>
          <Box sx={{ marginLeft: "-20px" }}>
            <Breadcrumb links={links} />
          </Box>
          <div className={style.storeTabContainer}>
            <Box
              sx={{ width: "100%" }}
              className={`cardSection ${style.tabBar}`}
            >
              <Box>
                <Tabs
                  value={value}
                  onChange={(event, value) => {
                    handleChange(value);
                  }}
                  aria-label="basic tabs example"
                  TabIndicatorProps={{}}
                  classes={{
                    indicator: style.active,
                    scroller: style.tabScroller,
                    scrollButtons: style.scrollButton,
                  }}
                  variant="scrollable"
                  scrollButtons={getAvailableTabs().length > 5}
                  allowScrollButtonsMobile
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
                <AppointmentTypeTable
                  tab={schedulerTab[0].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={1}>
                <AppointmentStatus
                  tab={schedulerTab[1].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={2}>
                <WorkingHourTable
                  tab={schedulerTab[2].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={3}>
                <NonWorkingHourTable
                  tab={schedulerTab[3].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={4}>
                <SchedulerNotes />
              </TabPanel>
              <TabPanel value={value} index={5}>
                <DoubleBookingRulesTable
                  tab={schedulerTab[5].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={6}>
                <AgeRestrictionRules
                  tab={schedulerTab[6].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={7}>
                <GeneralSettingsTable
                  tab={schedulerTab[7].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
            </Box>
          </div>
        </div>
      )}
    </SnackBarProvider>
  );
};

export default SchedulerSetup;
