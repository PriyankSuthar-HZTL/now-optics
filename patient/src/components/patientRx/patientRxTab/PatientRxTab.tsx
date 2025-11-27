import * as React from "react";
import { Tabs, Tab } from "@mui/material";
import Box from "@mui/material/Box";
import style from "./PatientRxTab.module.scss";
import { TabPanelProps } from "@/types/Patient.types";
import "../../../../../assets/styles/globals.scss";
import EyeGlassRx from "../eyeglassRx/EyeGlassRx";
import ContactRx from "../contactRx/ContactRx";
import { PatientRxTabItems } from "@/constants/patientRx.constants";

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
function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function PatientRxTabs(props: { patientId: string }) {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <div className={style.patientRxTabWrapper}>
      <Box sx={{ width: "100%" }} className={style.tabBar}>
        <Box>
          <Tabs
            value={value}
            onChange={handleChange}
            aria-label="basic tabs example"
            TabIndicatorProps={{ style: { display: "none" } }}
            classes={{ indicator: style.active }}
            data-testid="rx-tabs"
          >
            {PatientRxTabItems.map((tabInfo, index) => (
              <Tab
                label={tabInfo.tabLabel}
                {...a11yProps(index)}
                key={tabInfo.tabIndex + tabInfo.tabLabel}
                className={style.tabItems}
                classes={{ selected: style.activeColor }}
                data-tesid={`${index}-tab`}
              />
            ))}
          </Tabs>
        </Box>
        <TabPanel value={value} index={0}>
          <EyeGlassRx patientId={props?.patientId} />
        </TabPanel>
        <TabPanel value={value} index={1}>
          <ContactRx patientId={props?.patientId} />
        </TabPanel>
      </Box>
    </div>
  );
}
