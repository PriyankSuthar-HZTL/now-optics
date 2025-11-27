import dynamic from "next/dynamic";
import React, { FunctionComponent, useEffect, useState } from "react";

import { Box, Tab, Tabs } from "@mui/material";

import style from "./MasterSetup.module.scss";

import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";

import {
  LINKS,
  masterSetupHeader,
  mastersetupTab,
} from "@/constants/master-setup.constant";
import { TabPanelPropsDTO, TableHeaderDTO } from "@/types/scheduler.types";
import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";
import CountryTable from "./country/CountryTable";
import CountyTable from "./county/CountyTable";
import StateTable from "./state/StateTable";
import CityTable from "./city/CityTable";
import ZipTable from "./zip/ZipTable";
import MasterLookupTable from "./master-lookup/MasterLookupTable";
import ConfigurationTable from "./configuration/ConfigurationTable";
import RelationshipTypeTable from "./relationship-type/RelationshipTypeTable";
import MessageTable from "./message/MessageTable";
import PaperCaptureSubcategoryTable from "./paperCaptureSubcategory/paperCaptureSubcategoryTable";
import PatientNoteCategoryTable from "./patientNoteCategory/PatientNoteCategoryTable";
import usePermission from "@root/host/src/hooks/usePermission";
import { Permission } from "@/constants/setup-permission.constant";
import TaxEntityTable from "./taxEntity/TaxEntityTable";
import CompanyType from "./companyType/CompanyType";
import FailedQueueRequestTable from "./failedQueueRequests/FailedQueusRequestTable";
import TrackingInfoTable from "./trackingInfo/TrackingInfoTable";

const Breadcrumb = dynamic(() => import("Host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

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

const MasterSetup = () => {
  const [value, setValue] = React.useState(0);
  const [tableHeader, setTableHeader] = useState<TableHeaderDTO[]>(
    masterSetupHeader[0]
  );

  const { tabs, page } = usePermission({
    TABS: Permission.MASTER_SETUP.TABS,
    PAGE: Permission.MASTER_SETUP.PAGE,
  });

  const [
    companyTypeTab,
    taxEntityTab,
    configurationTab,
    masterLookupTab,
    messageTab,
    countryTab,
    stateTab,
    countyTab,
    cityTab,
    zipCodeTab,
    patientNoteTab,
    relationshipTypeTab,
    paperCaptureSubCategoryTab,
    failedQueueRequestTab,
    trackingInfoTab,
  ] = tabs;

  const [tabPermission, setTabPermission] = useState({
    companyTypeTab,
    taxEntityTab,
    configurationTab,
    masterLookupTab,
    messageTab,
    countryTab,
    stateTab,
    countyTab,
    cityTab,
    zipCodeTab,
    patientNoteTab,
    relationshipTypeTab,
    paperCaptureSubCategoryTab,
    failedQueueRequestTab,
    trackingInfoTab,
  });

  const handleChange = (newValue: number) => {
    setValue(newValue);
    setTableHeader(
      masterSetupHeader[newValue] ? masterSetupHeader[newValue] : []
    );
  };

  const updateDefaultTab = () => {
    if (companyTypeTab) {
      handleChange(0);
    } else if (taxEntityTab) {
      handleChange(1);
    } else if (configurationTab) {
      handleChange(2);
    } else if (masterLookupTab) {
      handleChange(3);
    } else if (messageTab) {
      handleChange(4);
    } else if (countryTab) {
      handleChange(5);
    } else if (stateTab) {
      handleChange(6);
    } else if (countyTab) {
      handleChange(7);
    } else if (cityTab) {
      handleChange(8);
    } else if (zipCodeTab) {
      handleChange(9);
    } else if (patientNoteTab) {
      handleChange(10);
    } else if (relationshipTypeTab) {
      handleChange(11);
    } else if (paperCaptureSubCategoryTab) {
      handleChange(12);
    } else if (failedQueueRequestTab) {
      handleChange(13);
    } else if (trackingInfoTab) {
      handleChange(14);
    }
  };

  useEffect(() => {
    updateDefaultTab();
  }, []);

  const getAvailableTabs = () =>
    mastersetupTab.filter((tab) => (tabPermission as any)[tab.permissionKey]);

  return (
    <SnackBarProvider>
      {page && (
        <div className={style.mainBox}>
          <Box sx={{ marginLeft: "-20px" }}>
            <Breadcrumb links={LINKS} />
          </Box>

          <div className={style.masterTabContainer}>
            <Box
              sx={{ width: "100%" }}
              className={`cardSection ${style.tabBar}`}
            >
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
                  scrollButtons={getAvailableTabs().length > 5}
                  variant="scrollable"
                >
                  {getAvailableTabs().map((tabInfo, index) => (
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
                <CompanyType
                  tab={mastersetupTab[0].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={1}>
                <TaxEntityTable
                  tab={mastersetupTab[1].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={2}>
                <ConfigurationTable
                  tab={mastersetupTab[2].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={3}>
                <MasterLookupTable
                  tab={mastersetupTab[3].tabLabel}
                  tableHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={4}>
                <MessageTable
                  tab={mastersetupTab[4].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={5}>
                <CountryTable
                  tab={mastersetupTab[5].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={6}>
                <StateTable
                  tab={mastersetupTab[6].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={7}>
                <CountyTable
                  tab={mastersetupTab[7].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={8}>
                <CityTable
                  tab={mastersetupTab[8].tabLabel}
                  tableHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={9}>
                <ZipTable
                  tab={mastersetupTab[9].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={10}>
                <PatientNoteCategoryTable
                  tab={mastersetupTab[10].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={11}>
                <RelationshipTypeTable
                  tab={mastersetupTab[11].tabLabel}
                  tableHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={12}>
                <PaperCaptureSubcategoryTable
                  tab={mastersetupTab[12].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={13}>
                <FailedQueueRequestTable
                  tab={mastersetupTab[13].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={14}>
                <TrackingInfoTable
                  tab={mastersetupTab[14].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
            </Box>
          </div>
        </div>
      )}
    </SnackBarProvider>
  );
};

export default MasterSetup;
