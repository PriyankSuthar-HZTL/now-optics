import * as React from "react";
import { Tabs, Tab } from "@mui/material";
import Box from "@mui/material/Box";
import style from "./PatientTabPanel.module.scss";
import { TabItems } from "../../../constants/PatientTabPanel.constansts";
import PatientOverview from "../../patientOverview/PatientOverview";
import { PatientTabPanelDTO, TabPanelProps } from "@/types/Patient.types";
import "../../../../../assets/styles/globals.scss";
import Demographics from "@/components/demographics";
import PatientCommunication from "../../patientCommunication/PatientCommunication";
import PatientCart from "@/components/patientCart/PatientCart";
import PatientReceipt from "@/components/patientReceipt/PatientReceipt";
import PatientRx from "@/components/patientRx/PatientRx";
import PatientAppointments from "@/components/patientAppointments/PatientAppointments";
import PatientNotes from "@/components/patientNotes/PatientNotes";
import PatientRelationship from "@/components/patientRelationship/PatientRelationship";
import PatientInsurance from "@/components/patientInsurance/PatientInsurance";
import PatientCapture from "@/components/PatientPaperCapture/PatientPaperCapture";
import PatientOrder from "@/components/patientOrder/PatientOrder";
import dynamic from "next/dynamic";
import type { PatientIntakePageProps } from "@root/host/src/types/Intake.types";
const PatientIntakeMedicalForm = dynamic(() => import("intake/Patient"), {
  ssr: false,
}) as React.FC<PatientIntakePageProps>;
const VisionIntake = dynamic(() => import("host/VisionIntake"), {
  ssr : false
}) as React.FC<VisionIntakeRemoteTypes>;

import usePermission from "@root/host/src/hooks/usePermission";
import { Permission } from "@/constants/patient-permission.constant";
import { parseQueryParamsForTab } from "@/utils/parseQueryParams";
import { useRouter } from "next/router";
import { ParsedUrlQuery } from "querystring";
import { VisionIntakeRemoteTypes } from "@root/host/src/types/visionIntake.types";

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

export default function PatientTabPanel(props: PatientTabPanelDTO) {
  const router = useRouter();
  const { page, tabs } = usePermission({
    PAGE: Permission.PAGE,
    TABS: Permission.TABS,
  });
  const { patientData, value, setValue } = props;

  const [
    getPatientOverview,
    getPatientOverviewLoyalityClub,
    getPatient,
    getCommunicationPreference,
    getCommunicationLog,
    getRelationShip,
    getReceipt,
    getProductOrder,
    getOrderGroup,
    getOrderCart,
    getAppointmentTab,
    getPerception,
    getInsurance,
    getPaperCapture,
    getNotes,
    getPatientIntake,
    getVisionIntake
  ] = tabs;

  const [tabPermission, setTabPermission] = React.useState<any>({
    patientOverviewTab: getPatientOverview || getPatientOverviewLoyalityClub,
    demoGraphicsTab: getPatient,
    communication: getCommunicationPreference || getCommunicationLog,
    relationShipTab: getRelationShip,
    receiptTab: getReceipt,
    orderTab: getProductOrder || getOrderGroup,
    cartTab: getOrderCart,
    appointmentTab: getAppointmentTab,
    rxTab: getPerception,
    insuranceTab: getInsurance,
    paperCaptureTab: getPaperCapture,
    notesTab: getNotes,
    medicalFormTab: getPatientIntake && getPatient,
    visionIntakeTab : getVisionIntake
  });

  const handleChange = (newValue: number) => {
    setValue(newValue);
  };

  const updateDefaultTab = () => {
    if (getPatientOverview || getPatientOverviewLoyalityClub) {
      handleChange(0);
    } else if (getPatient) {
      handleChange(1);
    } else if (getCommunicationPreference || getCommunicationLog) {
      handleChange(2);
    } else if (getRelationShip) {
      handleChange(3);
    } else if (getReceipt) {
      handleChange(4);
    } else if (getProductOrder || getOrderGroup) {
      handleChange(5);
    } else if (getOrderCart) {
      handleChange(6);
    } else if (getAppointmentTab) {
      handleChange(7);
    } else if (getPerception) {
      handleChange(8);
    } else if (getInsurance) {
      handleChange(9);
    } else if (getPaperCapture) {
      handleChange(10);
    } else if (getNotes) {
      handleChange(11);
    } else if (getPatient && getPatientIntake) {
      handleChange(12);
    } else if (getVisionIntake) {
      handleChange(13);
    }
  };

  const handelSelectedTab = () => {
    const parsedQueryParams = router.query as ParsedUrlQuery;
    const tabPanelSelected = parseQueryParamsForTab(parsedQueryParams);
    if (!tabPanelSelected.tabSelected) {
      updateDefaultTab();
    } else {
      const tabIndex = Number(tabPanelSelected.tabSelected);
      const tab = TabItems.find((tab) => tab.tabIndex === tabIndex);
      if (tab && tab.permissionKey && tabPermission[tab.permissionKey]) {
        setValue(tabIndex);
      } else {
        updateDefaultTab();
      }
    }
  };

  React.useEffect(() => {
    handelSelectedTab();
  }, [router.query, router?.isReady]);

  const getAvailableTabs = () =>
    TabItems.filter((tab) => (tabPermission as any)[tab.permissionKey]);

  return (
    <div className={style.patientTabContainer}>
      <Box sx={{ width: "100%" }} className={style.tabBar}>
        <Box>
          <Tabs
            value={value}
            onChange={(event, value) => {
              handleChange(value);
            }}
            aria-label="Patient File Tabs"
            TabIndicatorProps={{}}
            classes={{
              indicator: style.active,
              flexContainer: style.tabContainer,
              scroller: style.tabScroller,
            }}
          >
            {getAvailableTabs().map((tabInfo, index) => (
              <Tab
                label={tabInfo.tabLabel}
                {...a11yProps(index)}
                key={tabInfo.tabIndex}
                className={style.tabItems}
                classes={{ selected: style.activeColor }}
                value={tabInfo.tabIndex}
              />
            ))}
          </Tabs>
        </Box>
        <TabPanel value={value} index={0}>
          <PatientOverview patientData={patientData} />
        </TabPanel>
        <TabPanel value={value} index={1}>
          <Demographics patientId={patientData?.id} />
        </TabPanel>
        <TabPanel value={value} index={2}>
          <PatientCommunication patientId={patientData?.id} />
        </TabPanel>
        <TabPanel value={value} index={3}>
          <PatientRelationship patientData={patientData} />
        </TabPanel>
        <TabPanel value={value} index={4}>
          <PatientReceipt patientId={patientData?.id} />
        </TabPanel>
        <TabPanel value={value} index={5}>
          <PatientOrder
            patientId={patientData?.id}
            canGetProductOrder={getProductOrder}
            canGetOrderGroup={getOrderGroup}
            patientData={patientData}
          />
        </TabPanel>
        <TabPanel value={value} index={6}>
          <PatientCart patientId={patientData?.id} />
        </TabPanel>
        <TabPanel value={value} index={7}>
          <PatientAppointments patientId={patientData?.id} />
        </TabPanel>
        <TabPanel value={value} index={8}>
          <PatientRx patientId={patientData?.id} />
        </TabPanel>
        <TabPanel value={value} index={9}>
          <PatientInsurance patientId={patientData?.id} />
        </TabPanel>
        <TabPanel value={value} index={10}>
          <PatientCapture patientId={patientData?.id} />
        </TabPanel>
        <TabPanel value={value} index={11}>
          <PatientNotes patientId={patientData?.id} />
        </TabPanel>
        <TabPanel value={value} index={12}>
          <PatientIntakeMedicalForm patientId={patientData?.id} />
        </TabPanel>
        <TabPanel value={value} index={13}>
          <VisionIntake isPatient={false} viewMode={true} patientId={Number(patientData?.id)} />
        </TabPanel>
      </Box>
    </div>
  );
}
