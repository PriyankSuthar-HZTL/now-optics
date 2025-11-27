import dynamic from "next/dynamic";
import React, { FunctionComponent, useEffect, useState } from "react";

import { Box, Tabs, Tab } from "@mui/material";

import style from "./OrderSetup.module.scss";

import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";

import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";
import { TabPanelPropsDTO } from "@/types/scheduler.types";
import {
  LINKS,
  orderHeaders,
  orderSetupTab,
} from "@/constants/order.constants";
import JobHubRule from "./JobHubRule/JobHubRule";
import LabType from "./LabType/LabType";
import TenderType from "./TenderType/TenderType";
import RefundPaymentType from "./RefundPaymentType/RefundPaymentType";
import CourierServiceProvider from "./CourierServiceProvider/CourierServiceProvider";
import RemakeReason from "./RemakeReason/RemakeReason";
import LabCutOffFormula from "./LabCutOutFormula/LabCutOutFormula";
import PaymentLimit from "./PaymentLimit/PaymentLimit";
import RxRangeSetup from "./RxRangeSetup/RxRangeSetup";
import OrderStatusCodeSeq from "./OrderStatusCodeSeq/OrderStatusCodeSeq";
import useAxiosLoader from "@/hooks/useAxiosLoader";

import OrderGroupStatusCode from "./OrderGroupStatusCode/OrderGroupStatusCode";
import OrderStatus from "./OrderStatus/OrderStatus";
import { TableHeaderOptions } from "@/types/BaseInput.types";
import usePermission from "@root/host/src/hooks/usePermission";
import { Permission } from "@/constants/setup-permission.constant";
import RefundReason from "./RefundReason/RefundReason";
import ProductType from "./ProductType/ProductType";
import PromiseDay from "./PromiseDay/PromiseDay";

const Breadcrumb = dynamic(() => import("Host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

const BackdropLoader = dynamic(() => import("Host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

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

const OrderSetup = () => {
  const loading = useAxiosLoader();
  const [value, setValue] = React.useState(0);
  const [tableHeader, setTableHeader] = useState<TableHeaderOptions[]>(
    orderHeaders[0]
  );

  const { tabs, page } = usePermission({
    TABS: Permission.ORDER_SETUP.TABS,
    PAGE: Permission.ORDER_SETUP.PAGE,
  });

  const [
    jobHubRuleTab,
    labTypeTab,
    tenderTypeTab,
    refundPaymentTypeTab,
    courierServiceProviderTab,
    remakeReasonTab,
    labCutOutFormulaTab,
    rxRangeTab,
    orderStatusTab,
    paymentLimitTab,
    orderStatusCodeSequencingTab,
    orderGroupStatusCodeTab,
    RefundReasonTab,
    productTypeTab,
    promiseDayTab,
  ] = tabs;
  const [tabPermission, setTabPermission] = useState({
    jobHubRuleTab,
    labTypeTab,
    tenderTypeTab,
    refundPaymentTypeTab,
    courierServiceProviderTab,
    remakeReasonTab,
    labCutOutFormulaTab,
    rxRangeTab,
    orderStatusTab,
    paymentLimitTab,
    orderStatusCodeSequencingTab,
    orderGroupStatusCodeTab,
    RefundReasonTab,
    productTypeTab,
    promiseDayTab,
  });

  const handleChange = (newValue: number) => {
    setValue(newValue);
    setTableHeader(orderHeaders[newValue] ? orderHeaders[newValue] : []);
  };

  const updateDefaultTab = () => {
    if (jobHubRuleTab) {
      handleChange(0);
    } else if (labTypeTab) {
      handleChange(1);
    } else if (tenderTypeTab) {
      handleChange(2);
    } else if (refundPaymentTypeTab) {
      handleChange(3);
    } else if (courierServiceProviderTab) {
      handleChange(4);
    } else if (remakeReasonTab) {
      handleChange(5);
    } else if (labCutOutFormulaTab) {
      handleChange(6);
    } else if (rxRangeTab) {
      handleChange(7);
    } else if (orderStatusTab) {
      handleChange(8);
    } else if (paymentLimitTab) {
      handleChange(9);
    } else if (orderStatusCodeSequencingTab) {
      handleChange(10);
    } else if (orderGroupStatusCodeTab) {
      handleChange(11);
    } else if (RefundReasonTab) {
      handleChange(12);
    } else if (productTypeTab) {
      handleChange(13);
    } else if (promiseDayTab) {
      handleChange(14);
    }
  };

  useEffect(() => {
    updateDefaultTab();
  }, []);

  const getAvailableTabs = () =>
    orderSetupTab.filter((tab) => (tabPermission as any)[tab.permissionKey]);

  return (
    <SnackBarProvider>
      {page && (
        <div className={style.mainBox}>
          <Box sx={{ marginLeft: "-20px" }}>
            <Breadcrumb links={LINKS} />
          </Box>
          <div className={style.masterTabContainer}>
            <BackdropLoader openLoader={loading} />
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
                  variant="scrollable"
                  scrollButtons={getAvailableTabs().length > 5}
                  allowScrollButtonsMobile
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
                <JobHubRule
                  tab={orderSetupTab[0].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={1}>
                <LabType
                  tab={orderSetupTab[1].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={2}>
                <TenderType
                  tab={orderSetupTab[2].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={3}>
                <RefundPaymentType
                  tab={orderSetupTab[3].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={4}>
                <CourierServiceProvider
                  tab={orderSetupTab[4].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={5}>
                <RemakeReason
                  tab={orderSetupTab[5].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={6}>
                <LabCutOffFormula
                  tab={orderSetupTab[6].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={7}>
                <RxRangeSetup
                  tab={orderSetupTab[7].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={8}>
                <OrderStatus
                  tab={orderSetupTab[8].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={9}>
                <PaymentLimit
                  tab={orderSetupTab[9].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={10}>
                <OrderStatusCodeSeq
                  tab={orderSetupTab[10].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={11}>
                <OrderGroupStatusCode
                  tab={orderSetupTab[11].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={12}>
                <RefundReason
                  tab={orderSetupTab[12].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={13}>
                <ProductType
                  tab={orderSetupTab[13].tabLabel}
                  tabHeader={tableHeader}
                />
              </TabPanel>
              <TabPanel value={value} index={14}>
                <PromiseDay
                  tab={orderSetupTab[14].tabLabel}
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

export default OrderSetup;
