import React, { useEffect } from "react";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import style from "./frameOnlyModal.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useReactToPrint } from "react-to-print";
import Barcode from "react-barcode";
import {
  DATE_FORMAT,
  INPUT_MASK,
} from "@root/host/src/constants/common.constants";
import dayjs from "dayjs";
import { FrameOnlymodalProps } from "@/types/orderTab.types";
import { Box } from "@mui/material";
import { IMask } from "react-imask";
import Watermark from "../../../common/watermark/Watermark";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

function FrameOnlyModal(props: FrameOnlymodalProps) {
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

  const maskedMobile = IMask.createMask({
    mask: INPUT_MASK.MOBILE_NUMBER,
  });
  const getMaskedPhoneNumber = (phoneNumber: string) => {
    maskedMobile.resolve(phoneNumber);
    return maskedMobile.value;
  };

  useEffect(() => {
    var css = "@page { size: letter landscape; }",
      head = document.head || document.getElementsByTagName("head")[0],
      style = document.createElement("style");
    style.type = "text/css";
    style.media = "print";
    style.id = "newFrameOnly";
    style.appendChild(document.createTextNode(css));
    head.appendChild(style);
    return () => {
      const style = document.getElementById("newFrameOnly");
      style?.remove();
    };
  }, []);
  return (
    <Box display={"flex"} flexDirection={"column"}>
      <Box
        display={"flex"}
        flexDirection={"row"}
        justifyContent={"flex-end"}
        gap={"20px"}
        alignItems={"center"}
      >
        {!props.showCrossPrint && (
          <div className={style.btnWrapper}>
            <Button onClick={handlePrint} className={style.printButton}>
              Print
            </Button>
          </div>
        )}

        {!props.showCrossPrint && (
          <div className={style.modalHeader}>
            <div onClick={handleCloseJobSheet} className={style.closeIcon}>
              <IconSVG
                width="16"
                height="16"
                viewBox="0 0 15 15"
                fill="#4d4d4d"
                name="modal_cross"
              />
            </div>
          </div>
        )}
      </Box>
      <Box>
        <Grid className={style.rootContainer} ref={componentRef} container>
          {/* Watermark  */}
          {Boolean(data["IsPrepaidOrder"]) ? (
            <Watermark />
          ) : null}
          <Grid item xs={6} sx={{zIndex:"1"}}>
            <Grid
              container
              flexDirection={"row"}
              gap={"10px"}
              display={"flex"}
              justifyContent={"flex-start"}
            >
              <Grid item xs={12}>
                <Box display={"flex"} alignItems={"center"}>
                  <span className={`${style.headingOne} ${style.mr20}`}>
                    {data["StoreBrand"]}
                  </span>
                  <span className={`${style.headingOne} ${style.mr20}`}>
                    {data["Store"]}
                  </span>
                  <span className={`${style.headingOne} ${style.mr20}`}>
                    {orderNumber}
                  </span>
                  {data?.OrderNumber ? (
                    <div className={style.orderNumberBarcodeContainer}>
                      <Barcode value={data?.OrderNumber} />
                    </div>
                  ) : null}
                </Box>
              </Grid>
              <Grid item xs={12}>
                <Grid
                  container
                  gap={"10px"}
                  display={"flex"}
                  flexDirection={"row"}
                  justifyContent={"space-between"}
                >
                  <Grid item xs={4}>
                    <div className={style.listlabelContainer}>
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
                  </Grid>
                  <Grid item xs={7}>
                    <Grid
                      container
                      display={"flex"}
                      flexDirection={"column"}
                      justifyContent={"space-between"}
                      alignItems={"flex-end"}
                    >
                      <Grid item xs={12}>
                        <table className={style.commonTable}>
                          <tbody>
                            <tr>
                              <th>Source</th>
                              <td>{data["Source"]}</td>
                            </tr>
                            <tr>
                              <th>Frame</th>
                              <td>{data["Frame"]}</td>
                            </tr>
                            <tr>
                              <th>Glazing</th>
                              <td>{data["Glazing"]}</td>
                            </tr>
                            <tr>
                              <th>Product Number</th>
                              <td>{data["ProductCode"]}</td>
                            </tr>
                          </tbody>
                        </table>
                      </Grid>
                      <Grid item xs={12} style={{ marginTop: "10%" }}>
                        <div className={style.noteContainer}>
                          <p className={style.textStyle}>
                            {"Patient owned lenses to be mounted"}
                          </p>
                        </div>
                      </Grid>
                      <Grid item xs={12} style={{ marginTop: "60%" }}>
                        <div className={style.balanceDueContainer}>
                          <p className={style.textStyle}>
                            {data?.IsShipToPatient && data?.BalanceAmount === 0
                              ? "SHIP TO PATIENT"
                              : `Balance Due: $${data?.BalanceAmount?.toFixed(
                                  2
                                )}`}
                          </p>
                        </div>
                      </Grid>
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
          <Grid item xs={6}>
            {" "}
            <Grid
              container
              flexDirection={"column"}
              alignItems={"flex-end"}
              style={{ height: "100%" }}
              justifyContent={"space-between"}
            >
              <Grid
                item
                display={"flex"}
                flexDirection={"column"}
                alignItems={"flex-end"}
                style={{ width: "fit-content" }}
              >
                <Box>
                  <Box display={"flex"} alignItems={"center"}>
                    <span className={`${style.headingOne} ${style.mr20}`}>
                      {data["StoreBrand"]}
                    </span>
                    <span className={`${style.headingOne} ${style.mr20}`}>
                      {data["Store"]}
                    </span>
                  </Box>
                  {data["PatientFirstName"] && data["PatientLastName"] && (
                    <div className={style.patientNameContainer}>
                      <span>{`${data["PatientLastName"].slice(0, 2)}, ${
                        data["PatientFirstName"]
                      }`}</span>
                    </div>
                  )}
                </Box>
                {data?.IsShipToPatient ? (
                  <div className={style.shipToPatientContainer}>
                    <p className={style.textStyle}>SHIP TO PATIENT</p>
                  </div>
                ) : null}
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

export default FrameOnlyModal;
