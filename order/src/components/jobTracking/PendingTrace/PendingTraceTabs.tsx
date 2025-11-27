import React, { useState } from "react";

import { Box, Tab, Tabs } from "@mui/material";

import style from "./PendingTraceTabs.module.scss";

import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";

import {
  PendingTraceHeaders,
  PendingTraceTab,
} from "@/constants/jobTracking.constants";
import { TabPanelPropsDTO, TableHeaderDTO } from "@/types/jobTracking.types";
import BySKUTable from "./BySKU/BySKUTable";
import ByOrderTable from "./ByOrder/ByOrderTable";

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

const PendingTraceTabs = () => {
  const [value, setValue] = React.useState(0);
  const [tableHeader, setTableHeader] = useState<TableHeaderDTO[]>(
    PendingTraceHeaders[0]
  );

  const handleChange = (newValue: number) => {
    setValue(newValue);
    setTableHeader(
      PendingTraceHeaders[newValue] ? PendingTraceHeaders[newValue] : []
    );
  };

  return (
    <SnackBarProvider>
      <div className={style.mainBox}>
        <Box sx={{ width: "100%" }} className={style.tabBar}>
          <Box>
            <Tabs
              sx={{ marginLeft: "35px" }}
              value={value}
              onChange={(event, value) => {
                handleChange(value);
              }}
              classes={{
                indicator: style.active,
                scroller: style.tabScroller,
                scrollButtons: style.scrollButton,
              }}
              scrollButtons={PendingTraceTab.length > 5}
              variant="scrollable"
            >
              {PendingTraceTab?.map((tabInfo: any, index: any) => (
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
            <BySKUTable
              tab={PendingTraceTab[0].tabLabel}
              tabHeader={tableHeader}
            />
          </TabPanel>
          <TabPanel value={value} index={1}>
            <ByOrderTable
              tab={PendingTraceTab[1].tabLabel}
              tabHeader={tableHeader}
            />
          </TabPanel>
        </Box>
      </div>
    </SnackBarProvider>
  );
};

export default PendingTraceTabs;
