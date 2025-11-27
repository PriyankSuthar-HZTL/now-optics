import * as React from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import { SchedulerTabsConstants } from "../../constants/schedulerTabs.constants";
import {
  SchedulerTabDTO,
  SchedulerTabsProps,
} from "../../types/appointments.types";
import styles from "./SchedulerTabs.module.scss";

export default function SchedulerTabs(props: SchedulerTabsProps) {
  const { handleTabChange, selectedTab: value } = props;
  return (
    <Box className={styles.schedulerTabsWrapper}>
      <Tabs
        value={value}
        TabIndicatorProps={{
          style: { display: "none" },
        }}
        onChange={handleTabChange}
        textColor="inherit"
        variant="fullWidth"
        aria-label="day-breakup"
        className={styles.schedulerTabs}
      >
        {SchedulerTabsConstants.tabs.map((tab: SchedulerTabDTO) => (
          <Tab
            label={tab.label}
            tabIndex={tab.index}
            key={tab.label}
            className={
              value === tab.index
                ? styles.schedulerSelectedTab
                : styles.schedulerTab
            }
          />
        ))}
      </Tabs>
    </Box>
  );
}
