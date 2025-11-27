import React, { useState } from "react";

import { Box, Tabs, Tab } from "@mui/material";

import style from "./SchedulerNotes.module.scss";

import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";

import {
  schedularNotesHeaders,
  schedularNotesTab,
} from "@/constants/scheduler.constant";
import { TabPanelPropsDTO, TableHeaderDTO } from "@/types/scheduler.types";
import SchedularNotesTable from "./schedulerNotesTable/SchedulerNotesTable";
import CategoriesTable from "./categoriesTable/CategoriesTable";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/setup-permission.constant";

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

const SchedulerNotes = () => {
  const [value, setValue] = React.useState(0);
  const [tableHeader, setTableHeader] = useState<TableHeaderDTO[]>(
    schedularNotesHeaders[0]
  );

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
    setTableHeader(
      schedularNotesHeaders[newValue] ? schedularNotesHeaders[newValue] : []
    );
  };
  const [
    schedulerNotesSave,
    schedulerNotesUpdate,
    schedulerNotesDelete,
    schedulerNotesActivate,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.SCHEDULER_SETUP.SCHEDULER_NOTES,
    })
  ) as boolean[];
  const [
    schedulerNotesCategorySave,
    schedulerNotesCategoryUpdate,
    schedulerNotesCategoryDelete,
    schedulerNotesCategoryActivate,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.SCHEDULER_SETUP.SCHEDULER_NOTES_CATEGORY,
    })
  ) as boolean[];

  return (
    <SnackBarProvider>
      <div className={style.mainBox}>
        <Box sx={{ width: "100%" }} className={style.tabBar}>
          <Box>
            <Tabs
              value={value}
              onChange={handleChange}
              aria-label="basic tabs example"
              TabIndicatorProps={{}}
              classes={{
                indicator: style.active,
                scroller: style.tabScroller,
              }}
            >
              {schedularNotesTab.map((tabInfo, index) => (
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
            <SchedularNotesTable
              tab={schedularNotesTab[0].tabLabel}
              tabHeader={tableHeader}
              permission={{
                schedulerNotesSave,
                schedulerNotesUpdate,
                schedulerNotesActivate,
                schedulerNotesDelete,
              }}
            />
          </TabPanel>
          <TabPanel value={value} index={1}>
            <CategoriesTable
              tab={schedularNotesTab[1].tabLabel}
              tabHeader={tableHeader}
              permission={{
                schedulerNotesCategorySave,
                schedulerNotesCategoryDelete,
                schedulerNotesCategoryUpdate,
                schedulerNotesCategoryActivate,
              }}
            />
          </TabPanel>
        </Box>
      </div>
    </SnackBarProvider>
  );
};

export default SchedulerNotes;
