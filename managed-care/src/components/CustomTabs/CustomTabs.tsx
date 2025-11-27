import { Box, Tab, Tabs } from "@mui/material";
import { TabPanelProps, CustomTabsProps } from "../../types/customTabs.types";
import { useState } from "react";
import style from "./CustomTabs.module.scss";

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      {...other}
    >
      {value === index && <Box>{children}</Box>}
    </div>
  );
}

function CustomTabs({ tabsData, CTClassName }: CustomTabsProps) {
  const [tabValue, setTabValue] = useState<number>(0);
  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  return (
    <Box
      sx={{ width: "100%" }}
      className={`${CTClassName ? style[CTClassName] : style.customTabsContainer
        }`}
    >
      <Tabs
        style={{ paddingBottom: "10px" }}
        value={tabValue}
        onChange={handleTabChange}
        className={style.customTabs}
        TabIndicatorProps={{ className: style.customTabsIndicator }}
      >
        {tabsData.map((tab, index) => {
          if (tab.permission) {
            return (
              <Tab
                key={index}
                label={tab.label}
                className={`${style.customTab} ${tabValue === index && style.customTabSelected
                  }`}
                data-testid={`tab-${tab.label}`}
              />
            )
          }
        })}
      </Tabs>
      {tabsData.map((tab, index) => {
        if (tab.permission) {
          return (
            <TabPanel value={tabValue} index={index} key={index}>
              {tab.content}
            </TabPanel>
          )
        }
      })}
    </Box>
  );
}

export default CustomTabs;
