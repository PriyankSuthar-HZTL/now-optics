import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import Barcode from "react-barcode";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import style from "./ContactLens.module.scss";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useReactToPrint } from "react-to-print";
import { OtcmodalProps } from "@/types/orderTab.types";
import {
  DATE_FORMAT,
  INPUT_MASK,
} from "@root/host/src/constants/common.constants";
import { formatRxValue } from "@/utils/rx.utils";
import dayjs from "dayjs";
import { IMask } from "react-imask";
import Watermark from "../../../common/watermark/Watermark";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

function ContactLensModal(props: OtcmodalProps) {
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
    style.id = "newContactLens";
    style.appendChild(document.createTextNode(css));
    head.appendChild(style);
    return () => {
      const style = document.getElementById("newContactLens");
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
    <Grid
      ref={componentRef}
      container
      spacing={2}
      className={style.rootContainer}
    >
      {/* Watermark  */}
      {Boolean(data["IsPrepaidOrder"]) ? <Watermark /> : null}
      <Grid sx={{ zIndex: "1" }} className={style.positionRelative} item md={6}>
        <Grid container direction={"column"}>
          <Grid item>
            <div className={style.headerWrapper}>
              <span className={`${style.headingOne}`}>
                {data["StoreBrand"]}
              </span>
              <span className={style.headingOne}>{data["Store"]}</span>
              <span className={style.headingOne}>{data["OrderNumber"]}</span>
              <div className={style.orderBarcodeContainer}>
                <Barcode value={orderNumber} />
              </div>
            </div>
          </Grid>
          <Grid item>
            <div className={style.flexContainer}>
              <div className={style.orderDetails}>
                <div className={style.listLabelRow}>
                  <span className={style.listLabel}>Order Date:</span>
                  <span className={style.listLabelValue}>
                    {dayjs(data["OrderDate"]).format(DATE_FORMAT)}
                  </span>
                </div>
                <div className={style.listLabelRow}>
                  <span className={style.listLabel}>Promise Date:</span>
                  <span className={style.listLabelValue}>
                    {data?.PromiseDate
                      ? dayjs(data?.PromiseDate).format(DATE_FORMAT)
                      : ""}
                  </span>
                </div>
                <div className={style.listLabelRow}>
                  <span className={style.listLabel}>Order Type:</span>
                  <span className={style.listLabelValue}>Contact Lens</span>
                </div>
                <div className={style.listLabelRow}>
                  <span className={style.listLabel}>Patient Id:</span>
                  <span className={style.listLabelValue}>
                    {data["PatientId"]}
                  </span>
                </div>
                <div className={style.listLabelRow}>
                  <span className={style.listLabel}>Patient Name:</span>
                  <span
                    className={style.listLabelValue}
                  >{`${data["PatientLastName"]}, ${data["PatientFirstName"]}`}</span>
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
              <div className={style.tableContainer}>
                <table className={style.commonTable}>
                  <tbody>
                    <tr>
                      <th className={style.noBorder}></th>
                      <th>SPH</th>
                      <th>CYL</th>
                      <th>Axis</th>
                      <th>Add</th>
                    </tr>
                    <tr>
                      <th>Right</th>
                      <td>
                        {formatRxValue({
                          value: data["RightSphere"],
                          addPositiveOrNegativeSymbol: true,
                          isDecimal: true,
                        })}
                      </td>
                      <td>
                        {formatRxValue({
                          value: data["RightCylinder"],
                          addPositiveOrNegativeSymbol: true,
                          isDecimal: true,
                        })}
                      </td>
                      <td>{formatRxValue({ value: data["RightAxis"] })}</td>
                      <td>
                        {formatRxValue({
                          value: data?.RightAdd ?? data?.RightAddPowerText,
                          isDecimal: true,
                          returnEmptyOnNoValue: true,
                        })}
                      </td>
                    </tr>
                    <tr>
                      <th>Left</th>
                      <td>
                        {formatRxValue({
                          value: data["LeftSphere"],
                          addPositiveOrNegativeSymbol: true,
                          isDecimal: true,
                        })}
                      </td>
                      <td>
                        {formatRxValue({
                          value: data["LeftCylinder"],
                          addPositiveOrNegativeSymbol: true,
                          isDecimal: true,
                        })}
                      </td>
                      <td>{formatRxValue({ value: data["LeftAxis"] })}</td>
                      <td>
                        {formatRxValue({
                          value: data?.LeftAdd ?? data?.LeftAddPowerText,
                          isDecimal: true,
                          returnEmptyOnNoValue: true,
                        })}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </Grid>
          <Grid item mt={4}>
            <div>
              <table className={style.clProductTable}>
                <tbody>
                  <tr>
                    <th className={style.noBorder}></th>
                    <th>CL Product</th>
                    <th>Base Curve</th>
                    <th>Diameter</th>
                    <th>Qty</th>
                  </tr>
                  <tr>
                    <th>Right</th>
                    <td>{data["RightCLProduct"]}</td>
                    <td>
                      {formatRxValue({
                        value: data["RightBaseCurve"],
                        isDecimal: true,
                      })}
                    </td>
                    <td>
                      {formatRxValue({
                        value: data["RightDiameter"],
                        isDecimal: true,
                      })}
                    </td>
                    <td>{data["RightQuantity"]}</td>
                  </tr>
                  <tr>
                    <th>Left</th>
                    <td>{data["LeftCLProduct"]}</td>
                    <td>
                      {formatRxValue({
                        value: data["LeftBaseCurve"],
                        isDecimal: true,
                      })}
                    </td>
                    <td>
                      {formatRxValue({
                        value: data["LeftDiameter"],
                        isDecimal: true,
                      })}
                    </td>
                    <td>{data["LeftQuantity"]}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Grid>
          <Grid
            item
            style={{
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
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
      <Grid className={style.positionRelative} item md={6}>
        {!props.showCrossPrint && (
          <div className={style.modalHeader}>
            <div onClick={handleCloseJobSheet} className={style.closeIcon}>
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
      </Grid>
    </Grid>
  );
}

export default ContactLensModal;
