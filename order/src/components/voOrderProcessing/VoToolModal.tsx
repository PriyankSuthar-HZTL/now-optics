import React from "react";
import { TabPanelPropsDTO } from "@/types/jobTracking.types";

import style from "./VoToolModal.module.scss";
import { Box, Button, Tab, Tabs } from "@mui/material";
import { voTooTabs } from "@/constants/voOrderProcessing.constants";
import VoToolSH from "./VoToolSH";
import VoToolPD from "./VoToolPD";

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

export interface VoToolPropsDTO {
  handleClose: () => void;
}

const VoToolModal = (props: VoToolPropsDTO) => {
  const { handleClose } = props;
  const [value, setValue] = React.useState(0);

  const handleChange = (newValue: number) => {
    setValue(newValue);
  };

  const handleNextButton = () => {
    setValue(1);
  };

  const handleDoneButton = () => {
    handleClose();
  };

  return (
    <div className={style.mainBox}>
      <div className={style.masterTabContainer}>
        <Box sx={{ width: "100%" }} className={style.tabBar}>
          <Box>
            <Tabs
              value={value}
              onChange={(event, value) => {
                handleChange(value);
              }}
              classes={{
                indicator: style.active,
                scroller: style.tabScroller,
                scrollButtons: style.scrollButton,
              }}
              variant="scrollable"
              scrollButtons="auto"
            >
              {voTooTabs.map((tabInfo, index) => (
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
            <VoToolPD />
            <Box className={style.buttonWrapper}>
              <Button className={style.nextButton} onClick={handleNextButton}>
                Next
              </Button>
            </Box>
          </TabPanel>
          <TabPanel value={value} index={1}>
            <VoToolSH />
            <Box className={style.buttonWrapper}>
              <Button className={style.doneButton} onClick={handleDoneButton}>
                Done
              </Button>
            </Box>
          </TabPanel>
        </Box>
      </div>
    </div>
  );
};

export default VoToolModal;
