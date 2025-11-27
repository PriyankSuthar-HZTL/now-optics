import React, { useEffect } from "react";
import { Box, Button, Grid } from "@mui/material";
import style from "./Spectacle.module.scss";
import Barcode from "react-barcode";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { useReactToPrint } from "react-to-print";
import { SpectacleModalProps } from "@/types/orderTab.types";
import {
  DATE_FORMAT,
  INPUT_MASK,
} from "@root/host/src/constants/common.constants";
import dayjs from "dayjs";
import { IMask } from "react-imask";
import Watermark from "../../../common/watermark/Watermark";
import { formatRxValue } from "@/utils/rx.utils";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

function SpectacleModal(props: SpectacleModalProps) {
  const { data, handleCloseJobSheet, orderNumber, IsAllJobSheetView } = props;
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
    style.id = "newSpectacle";
    style.appendChild(document.createTextNode(css));
    head.appendChild(style);
    return () => {
      const style = document.getElementById("newSpectacle");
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
        <Grid
          className={style.rootContainer}
          ref={componentRef}
          container
          spacing={2}
          style={{ maxHeight: IsAllJobSheetView ? "none" : "70vh" }}
        >
          {/* Watermark  */}
          {Boolean(data["IsPrepaidOrder"]) ? <Watermark /> : null}
          <Grid item xs={6} sx={{ zIndex: "1" }}>
            <Grid container direction={"column"} gap={"10px"}>
              <Grid item>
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
              <Grid item>
                <Grid
                  container
                  direction="row"
                  gap={"10px"}
                  display={"flex"}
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
                        <span className={style.listLabel}>Promise Date:</span>
                        <span className={style.listLabelValue}>
                          {data?.PromiseDate
                            ? dayjs(data?.PromiseDate).format(DATE_FORMAT)
                            : ""}
                        </span>
                      </div>
                      <div className={style.listLabelRow}>
                        <span className={style.listLabel}>Order Type:</span>
                        <span className={style.listLabelValue}>Spectacle</span>
                      </div>
                      <div className={style.listLabelRow}>
                        <span className={style.listLabel}>Patient Id:</span>
                        <span className={style.listLabelValue}>
                          {data["PatientId"]}
                        </span>
                      </div>
                      <div className={style.listLabelRow}>
                        <span className={style.listLabel}>Patient Name:</span>
                        {data["PatientFirstName"] &&
                          data["PatientLastName"] && (
                            <span className={style.listLabelValue}>{`${data[
                              "PatientLastName"
                            ].slice(0, 2)}, ${data["PatientFirstName"]}`}</span>
                          )}
                      </div>
                      <div className={style.listLabelRow}>
                        <span className={style.listLabel}>Patient Phone:</span>
                        <span className={style.listLabelValue}>
                          {getMaskedPhoneNumber(data["PatientPhoneNumber"])}
                        </span>
                      </div>
                      <div className={style.listLabelRow}>
                        <span className={style.listLabel}>Employee:</span>
                        {data["EmpFirstName"] && data["EmpLastName"] && (
                          <span
                            className={style.listLabelValue}
                          >{`${data["EmpLastName"]}, ${data["EmpFirstName"]}`}</span>
                        )}
                      </div>
                    </div>
                  </Grid>
                  <Grid item xs={7}>
                    <Grid container>
                      <Grid item xs={12}>
                        <div className={`${style.bphTable}`}>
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
                                <td>
                                  {formatRxValue({ value: data["RightAxis"] })}
                                </td>
                                <td>
                                  {formatRxValue({
                                    value:
                                      data?.RightAdd ?? data?.RightAddPowerText,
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
                                <td>
                                  {formatRxValue({ value: data["LeftAxis"] })}
                                </td>
                                <td>
                                  {formatRxValue({
                                    value:
                                      data?.LeftAdd ?? data?.LeftAddPowerText,
                                    isDecimal: true,
                                    returnEmptyOnNoValue: true,
                                  })}
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </Grid>
                      <Grid item xs={12}>
                        <div
                          className={`${style.tableContainer} ${style.prismTable}`}
                        >
                          <table className={style.commonTable}>
                            <tbody>
                              <tr>
                                <th className={style.noBorder}></th>
                                <th>Prism/Base</th>
                                <th>Mono Pd</th>
                                <th>Seg Ht</th>
                                <th>OC Ht</th>
                              </tr>
                              <tr>
                                <th>Right</th>
                                <td>
                                  {`${formatRxValue({
                                    value: data["RightPIN"],
                                    isDecimal: true,
                                    returnEmptyOnNoValue: true,
                                  })} ${
                                    data["RightPIN"] < 0
                                      ? "Out"
                                      : data["RightPIN"] > 0
                                      ? "In"
                                      : ""
                                  }`}
                                  <br />
                                  {`${formatRxValue({
                                    value: data["RightPUP"],
                                    isDecimal: true,
                                    returnEmptyOnNoValue: true,
                                  })} ${
                                    data["RightPUP"] < 0
                                      ? "Down"
                                      : data["RightPUP"] > 0
                                      ? "Up"
                                      : ""
                                  }`}
                                </td>
                                <td>
                                  {formatRxValue({
                                    value: data["RightMonoPD"],
                                    isDecimal: true,
                                  })}
                                </td>
                                <td>
                                  {formatRxValue({
                                    value: data["RightSegHt"],
                                    isDecimal: true,
                                    returnEmptyOnNoValue: true,
                                  })}
                                </td>
                                <td>
                                  {formatRxValue({
                                    value: data["RightOCHt"],
                                    isDecimal: true,
                                    returnEmptyOnNoValue: true,
                                  })}
                                </td>
                              </tr>
                              <tr>
                                <th>Left</th>
                                <td>
                                  {`${formatRxValue({
                                    value: data["LeftPIN"],
                                    isDecimal: true,
                                    returnEmptyOnNoValue: true,
                                  })} ${
                                    data["LeftPIN"] < 0
                                      ? "Out"
                                      : data["LeftPIN"] > 0
                                      ? "In"
                                      : ""
                                  }`}
                                  <br />
                                  {`${formatRxValue({
                                    value: data["LeftPUP"],
                                    isDecimal: true,
                                    returnEmptyOnNoValue: true,
                                  })} ${
                                    data["LeftPUP"] < 0
                                      ? "Down"
                                      : data["LeftPUP"] > 0
                                      ? "Up"
                                      : ""
                                  }`}
                                </td>
                                <td>
                                  {formatRxValue({
                                    value: data["LeftMonoPD"],
                                    isDecimal: true,
                                  })}
                                </td>
                                <td>
                                  {formatRxValue({
                                    value: data["LeftSegHt"],
                                    isDecimal: true,
                                    returnEmptyOnNoValue: true,
                                  })}
                                </td>
                                <td>
                                  {formatRxValue({
                                    value: data["LeftOCHt"],
                                    isDecimal: true,
                                    returnEmptyOnNoValue: true,
                                  })}
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </Grid>
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>

              <Grid item className={style.rthContainer}>
                <div>
                  <table className={style.commonTableRth}>
                    <tbody>
                      <tr>
                        <th className={style.noBorder}></th>
                        <th>Lens</th>
                        <th>Material</th>
                        <th>Add Ons</th>
                        <th>Tint</th>
                      </tr>
                      <tr>
                        <th>Right</th>
                        <td>{data["RightEyeLens"]}</td>
                        <td>{data["Material"]}</td>
                        <td>{data["AddOns"]}</td>
                        <td>{data["Tint"]}</td>
                      </tr>
                      <tr>
                        <th>Left</th>
                        <td>{data["LeftEyeLens"]}</td>
                        <td>{data["Material"]}</td>
                        <td>{data["AddOns"]}</td>
                        <td>{data["Tint"]}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Grid>

              <Grid item>
                <Grid
                  container
                  display={"flex"}
                  justifyContent={"space-between"}
                >
                  <Grid item xs={6}>
                    <table className={style.commonTable}>
                      <tbody>
                        <tr>
                          <th className={style.noBorder}></th>
                          <th>Frame Ordered</th>
                        </tr>
                        <tr>
                          <th>Frame Source</th>
                          <td>{data["Source"]}</td>
                        </tr>
                        <tr>
                          <th>Lens Source</th>
                          <td>{data["LensSource"]}</td>
                        </tr>
                        <tr>
                          <th>Trace Attached</th>
                          <td>
                            {data?.IsTraceDataAttached === true ? "Yes" : ""}
                            {data?.IsTraceDataAttached === false ? "No" : ""}
                          </td>
                        </tr>
                        <tr>
                          <th>Frame</th>
                          <td>{data["Frame"]}</td>
                        </tr>
                        <tr>
                          <th>Color</th>
                          <td>{data["Color"]}</td>
                        </tr>
                        <tr>
                          <th>Eye Size</th>
                          <td>
                            {formatRxValue({
                              value: data["EyeSize"],
                              isDecimal: true,
                            })}
                          </td>
                        </tr>
                        <tr>
                          <th>Bridge</th>
                          <td>
                            {formatRxValue({
                              value: data["Bridge"],
                              isDecimal: true,
                            })}
                          </td>
                        </tr>
                        <tr>
                          <th>Temple</th>
                          <td>{data["Temple"]}</td>
                        </tr>
                        <tr>
                          <th>Glazing</th>
                          <td>{data["Glazing"]}</td>
                        </tr>
                        <tr>
                          <th>Product Code</th>
                          <td>{data["ProductCode"]}</td>
                        </tr>
                        <tr>
                          <th>Barcode</th>
                          <td>
                            <div className={style.productBarcode}>
                              <Barcode value={data["ProductCode"]} />
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <th>Lab Bin</th>
                          <td>{data["LabBin"]}</td>
                        </tr>
                        <tr>
                          <th>Circ</th>
                          <td>{data["Circ"]}</td>
                        </tr>
                      </tbody>
                    </table>
                  </Grid>
                  <Grid
                    item
                    xs={6}
                    display={"flex"}
                    flexDirection={"column"}
                    justifyContent={"space-between"}
                    alignItems={"flex-end"}
                  >
                    <div className={style.serviceTable}>
                      <table className={style.commonTableSingleRow}>
                        <tbody>
                          <tr>
                            <th>Services</th>
                          </tr>
                          {data?.ServiceList?.map(
                            (service: string, index: number) => (
                              <tr key={index}>
                                <td>{service}</td>
                              </tr>
                            )
                          )}
                        </tbody>
                      </table>
                    </div>
                    <div>
                      <div className={style.balanceDueContainer}>
                        <p className={style.textStyle}>
                          {data?.IsShipToPatient && data?.BalanceAmount === 0
                            ? "SHIP TO PATIENT"
                            : `Balance Due: $${data?.BalanceAmount?.toFixed(
                                2
                              )}`}
                        </p>
                      </div>
                      <div className={style.dateContainer}>
                        <p className={style.textStyle}>{data?.JulianDate}</p>
                      </div>
                    </div>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
          <Grid item xs={6}>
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
              <Grid
                item
                display={"flex"}
                flexDirection={"column"}
                justifyContent={"flex-end"}
              >
                <div className={style.orderBarcodeVertical}>
                  <div>
                    <p className={style.barcodeText}>{data?.OrderNumber}</p>
                  </div>
                  <div>
                    <Barcode value={data?.OrderNumber} />
                  </div>
                </div>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

export default SpectacleModal;
