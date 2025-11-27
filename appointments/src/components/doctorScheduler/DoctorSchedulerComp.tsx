import React, { SyntheticEvent, useEffect, useState } from "react";
import styles from "./DoctorSchedulerComp.module.scss";
import {
  Box,
  Container,
  Typography,
  Tabs,
  Tab,
  IconButton,
} from "@mui/material";
import { BreadcrumbProps } from "../../../../host/src/types/Breadcrumb.types";
import dynamic from "next/dynamic";
import {
  ClinicalSchedulerTabs,
  DoctorSchedulerConstants,
} from "../../constants/doctorScheduler.constants";
import DoctorSchedulerTable from "../doctorSchedulerTable/DoctorSchedulerTable";
import { SnackBarProvider } from "../../context/SnackbarContext";
import SideBarContextProvider from "../../context/SideBarStateContext";
import { Permission } from "@/constants/doctorScheduler-permission.constants";
import usePermission from "../../../../host/src/hooks/usePermission";
import { TabPanelProps } from "@/types/appointments.types";
import { a11yProps } from "@/utils/commonUtils";
import { useAppSelector } from "@root/host/src/store/useStore";
import ExportToExcelIcon from "../../../../assets/Images/icons/ExportToExcelIcon.svg";
import Image from "next/image";
import ClinicalSchedulerReport from "../clinicalSchedulerReport/ClinicalSchedulerReport";
const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as React.FunctionComponent<BreadcrumbProps>;

function ClinicalSchedulerTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`packingslip-tabpanel-${index}`}
      aria-labelledby={`packingslip-tab-${index}`}
      {...other}
    >
      {value === index && <div> {children}</div>}
    </div>
  );
}

const DoctorSchedulerComp = () => {
  usePermission({
    PAGE: [Permission.GET_CLINICAL_SCHEDULE],
    TABS: [],
  });
  const [tabValue, setTabValue] = useState(0);
  const [tabsArr, setTabsArr] = useState<string[]>(ClinicalSchedulerTabs);
  const [isReportOpen, setIsReportOpen] = useState<boolean>(false);
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);

  const handleTabChange = (_event: SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  useEffect(() => {
    if (isCDC) {
      setTabValue(0);
      const tabs = ClinicalSchedulerTabs.filter((item) => item !== "Doctors");
      setTabsArr(tabs);
    } else {
      setTabsArr(ClinicalSchedulerTabs);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCDC]);

  const handleExcelButtonClick = () => {
    setIsReportOpen(true);
  };

  return (
    <SnackBarProvider>
      <SideBarContextProvider>
        <div className={styles.doctorSchedulerPage}>
          <Box className={styles.doctorSchedulerBreadcrumbsWrapper}>
            <Breadcrumb
              key={"doctor-scheduler-breadCrumb"}
              links={DoctorSchedulerConstants.LINKS}
            ></Breadcrumb>
          </Box>
          <Container className={styles.doctorSchedulerWrapper}>
            <Box className={styles.doctorSchedulerhHeadingWrapper}>
              <Typography
                component={"h2"}
                gutterBottom
                className="iris_table_heading"
              >
                {DoctorSchedulerConstants.DOCTOR_SCHEDULER}
              </Typography>
              <IconButton
                aria-label="close-icon-button"
                onClick={handleExcelButtonClick}
              >
                <Image
                  src={ExportToExcelIcon}
                  width={24}
                  height={24}
                  alt="close"
                />
              </IconButton>
            </Box>
            <div className={`cardSection ${styles.clinicalSchedulerContent}`}>
              <Tabs
                value={tabValue}
                onChange={handleTabChange}
                aria-label="clinical-scheduler-tabs"
                classes={{
                  indicator: styles.activeTab,
                  scroller: styles.tabScroller,
                }}
              >
                {tabsArr.map((tab, index) => (
                  <Tab
                    key={index}
                    label={tab}
                    {...a11yProps(index)}
                    classes={{
                      root: styles.tabRoot,
                      selected: styles.selectedTab,
                    }}
                  />
                ))}
              </Tabs>

              {!isCDC ? (
                <>
                  <ClinicalSchedulerTabPanel value={tabValue} index={0}>
                    <DoctorSchedulerTable isTableForVO={false} />
                  </ClinicalSchedulerTabPanel>
                  <ClinicalSchedulerTabPanel value={tabValue} index={1}>
                    <DoctorSchedulerTable isTableForVO={true} />
                  </ClinicalSchedulerTabPanel>
                </>
              ) : (
                <ClinicalSchedulerTabPanel value={tabValue} index={0}>
                  <DoctorSchedulerTable isTableForVO={true} />
                </ClinicalSchedulerTabPanel>
              )}
            </div>
          </Container>
          {isReportOpen && (
            <ClinicalSchedulerReport
              open={isReportOpen}
              setOpen={setIsReportOpen}
            />
          )}
        </div>
      </SideBarContextProvider>
    </SnackBarProvider>
  );
};

export default DoctorSchedulerComp;
