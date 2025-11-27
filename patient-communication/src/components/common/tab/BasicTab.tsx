import React from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import {
  TabPanelProps,
  BasicTabsProps,
} from "@/types/patientCommunication.types";
import styles from "./BasicTab.module.scss";
import { useRouter } from "next/router";

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function BasicTabs(props: BasicTabsProps) {
  const { initialValue, customStyle, allTabs } = props;
  const [value, setValue] = React.useState(initialValue);
  const router = useRouter();

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  React.useEffect(() => {
    if (router.query?.selectedTabIndex) {
      setValue(Number(router.query.selectedTabIndex));
    }
  }, [router.query, router?.isReady]);

  return (
    <div className={`cardSection ${styles.patientTabContainer}`}>
      <Box sx={{ width: "100%", ...customStyle }} className={styles.tabBar}>
        <Box>
          <Tabs
            value={value}
            onChange={handleChange}
            aria-label="patient communication tabs"
            classes={{
              indicator: styles.active,
              flexContainer: styles.tabContainer,
              scroller: styles.tabScroller,
            }}
          >
            {allTabs.map((tab, idx) => (
              <Tab
                key={idx}
                label={tab?.label}
                {...a11yProps(tab?.index)}
                className={styles.tabItems}
                classes={{ selected: styles.activeColor }}
                value={tab.index}
              />
            ))}
          </Tabs>
        </Box>
        {allTabs.map(({ index, renderComponent: TabComponent }, idx) => (
          <TabPanel
            key={idx}
            value={value}
            index={index}
            className={styles.noPadding}
          >
            <TabComponent />
          </TabPanel>
        ))}
      </Box>
    </div>
  );
}
