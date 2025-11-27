import * as React from "react";
import { Tabs, Tab } from "@mui/material";
import Box from "@mui/material/Box";
import style from "./AddUserTabPanel.module.scss";
import { AddUserTabItems } from "@/constants/user.constants";
import { TabPanelProps } from "@/types/Store.types";
import "../../../../../assets/styles/globals.scss";
import LicenseInformation from "../../user-setup/add-new/licenseInformation/LicenseInformation"
import PayInformation from "@/components/user-setup/add-new/payInformation/PayInformation";
import { AddUserTabPanelProps } from "@/types/common.types";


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

export default function AddUserTabPanel(props: AddUserTabPanelProps) {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
    props.setTabStatus(newValue);
  };

  return (
    <div className={style.storeTabContainer}>
      <Box sx={{ width: "100%" }} className={style.tabBar}>
        <Box>
          <Tabs
            value={value}
            onChange={handleChange}
            aria-label="basic tabs example"
            TabIndicatorProps={{}}
            classes={{
              indicator: style.active,
              flexContainer: style.tabContainer,
              scroller: style.tabScroller,
            }}
            data-testid="store-tab-panel"
          >
            {AddUserTabItems.map((tabInfo, index) => (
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
          <LicenseInformation />
        </TabPanel>
        <TabPanel value={value} index={1}>
          <PayInformation action={props.getAddUpdateStatus}
            payinformationArray={props.payinformationArray}
            setPayinformationArray={props.setPayinformationArray}
            doctorId={props.doctorId}
          />
        </TabPanel>


      </Box>
    </div>
  );
}
