import React, { useEffect } from "react";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import style from "./OtcModal.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useReactToPrint } from "react-to-print";
import Barcode from "react-barcode";
import {
  OtcDcAssignedOrder,
  OtcmodalProps,
  OtcStoreAssignedOrder,
} from "@/types/orderTab.types";
import {
  DATE_FORMAT,
  INPUT_MASK,
} from "@root/host/src/constants/common.constants";
import dayjs from "dayjs";
import { IMask } from "react-imask";
import Watermark from "../../../common/watermark/Watermark";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

function OtcModal(props: OtcmodalProps) {
  const {
    data,
    handleCloseJobSheet,
    storeNumber,
    orderNumber,
    orderType,
    processedDate,
  } = props;
  const componentRef = React.useRef(null);
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });
  useEffect(() => {
    var css = "@page { size: letter landscape; }",
      head = document.head || document.getElementsByTagName("head")[0],
      style = document.createElement("style");
    style.type = "text/css";
    style.media = "print";
    style.id = "newOtc";
    style.appendChild(document.createTextNode(css));
    head.appendChild(style);
    return () => {
      const style = document.getElementById("newOtc");
      style?.remove();
    };
  }, []);
  const maskedMobile = IMask.createMask({
    mask: INPUT_MASK.MOBILE_NUMBER,
  });
  const getMaskedPhoneNumber = (phoneNumber: string) => {
    maskedMobile.resolve(phoneNumber);
    return maskedMobile.value;
  };
  return (
    <Grid className={style.rootContainer} ref={componentRef} container>
      {/* Watermark  */}
      {Boolean(data["IsPrepaidOrder"]) ? <Watermark /> : null}
      <Grid item md={6} sx={{ zIndex: "1" }}>
        <Grid container direction={"column"}>
          <Grid item>
            <div className={style.headerWrapper}>
              <span className={`${style.headingOne}`}>
                {data["StoreBrand"]}&nbsp;{data["Store"]}
              </span>
              <span className={style.headingOne}>{orderNumber}</span>
              <div className={style.orderNumberBarcodeContainer}>
                <Barcode value={orderNumber} />
              </div>
            </div>
          </Grid>
          <Grid item container>
            <Grid item md={4} paddingRight={"10px"}>
              <div>
                <div>
                  <div className={style.listLabelRow}>
                    <span className={style.listLabel}>Order Date:</span>
                    <span className={style.listLabelValue}>
                      {dayjs(data["OrderDate"]).format(DATE_FORMAT)}
                    </span>
                  </div>
                  <div className={style.listLabelRow}>
                    <span className={style.listLabel}>Patient Id:</span>
                    <span className={style.listLabelValue}>
                      {data["PatientId"]}
                    </span>
                  </div>
                  <div className={style.listLabelRow}>
                    <span className={style.listLabel}>Patient Name:</span>
                    <span className={style.listLabelValue}>{`${data[
                      "PatientLastName"
                    ].slice(0, 2)}, ${data["PatientFirstName"]}`}</span>
                  </div>
                  <div className={style.listLabelRow}>
                    <span className={style.listLabel}>Patient Phone:</span>
                    <span className={style.listLabelValue}>
                      {getMaskedPhoneNumber(data["PatientPhoneNumber"])}
                    </span>
                  </div>
                  <div className={style.listLabelRow}>
                    <span className={style.listLabel}>Employee:</span>
                    <span
                      className={style.listLabelValue}
                    >{`${data["EmpLastName"]}, ${data["EmpFirstName"]}`}</span>
                  </div>
                </div>
              </div>
            </Grid>
            <Grid
              item
              md={8}
              display={"flex"}
              alignItems={"flex-start"}
              justifyContent={"flex-end"}
            >
              {data?.OtcDcAssignedOrders && (
                <table className={style.commonTable}>
                  <tbody>
                    <tr>
                      <th>Source</th>
                      <th>DC Assign</th>
                      <th>Product</th>
                      <th>Product Number</th>
                      <th>Qty</th>
                    </tr>
                    {data?.OtcDcAssignedOrders?.map(
                      (order: OtcDcAssignedOrder) => {
                        return (
                          <tr key={order?.ProductNumber}>
                            <td>{order?.Source}</td>
                            <td>{order?.AssignedDc}</td>
                            <td>{order?.ProductName}</td>
                            <td>{order?.ProductNumber}</td>
                            <td>{order?.Quantity}</td>
                          </tr>
                        );
                      }
                    )}
                  </tbody>
                </table>
              )}
              {data?.OtcStoreAssignedOrders && !data.OtcDcAssignedOrders && (
                <table className={style.commonTable}>
                  <tbody>
                    <tr>
                      <th>Source</th>
                      <th>Store Assigned</th>
                      <th>Product</th>
                      <th>Product Number</th>
                      <th>Qty</th>
                    </tr>
                    {data?.OtcStoreAssignedOrders?.map(
                      (order: OtcStoreAssignedOrder) => {
                        return (
                          <tr key={order?.ProductNumber}>
                            <td>{order?.Source}</td>
                            <td>{order?.AssignedStore}</td>
                            <td>{order?.ProductName}</td>
                            <td>{order?.ProductNumber}</td>
                            <td>{order?.Quantity}</td>
                          </tr>
                        );
                      }
                    )}
                  </tbody>
                </table>
              )}
            </Grid>
          </Grid>
          <Grid item justifyContent={"flex-end"}>
            <div className={style.balanceDueContainer}>
              <Button className={style.dueBtn}>
                {data?.IsShipToPatient && data?.BalanceAmount === 0
                  ? "SHIP TO PATIENT"
                  : `Balance Due: $${data?.BalanceAmount?.toFixed(2)}`}
              </Button>
            </div>
          </Grid>
        </Grid>
      </Grid>
      <Grid item md={6}>
        {!props.showCrossPrint && (
          <div className={style.modalHeader}>
            <div
              onClick={props.handleCloseJobSheet}
              className={style.closeIcon}
            >
              <IconSVG
                width="12"
                height="12"
                viewBox="0 0 15 15"
                fill="#4d4d4d"
                name="modal_cross"
              />
            </div>
          </div>
        )}
        {!props.showCrossPrint && (
          <div className={style.btnWrapper}>
            <Button onClick={handlePrint} className={style.printButton}>
              Print
            </Button>
          </div>
        )}
        <div className={style.storeCodeStyle}>
          <span>
            {data["StoreBrand"]}&nbsp;{data["Store"]}
          </span>
          <span>
            {data["PatientFirstName"]} {data["PatientLastName"]}
          </span>
          {data?.IsShipToPatient ? (
            <div className={style.balanceDueContainer}>
              <Button className={style.dueBtn}>SHIP TO PATIENT</Button>
            </div>
          ) : null}
        </div>
      </Grid>
    </Grid>
  );
}

export default OtcModal;
