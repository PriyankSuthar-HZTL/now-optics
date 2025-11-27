import {
  ParsedRxDataDTO,
  RxEyeDTO,
  RxInfoViewDetailsDTO,
} from "@/types/virtualOptician.types";
import {
  AlertColor,
  Box,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import React, { useCallback, useEffect, useState } from "react";

import {
  RxInfoViewDetailsConstant,
  RxInfoDetailsHeader,
} from "@/constants/virtualOptician.constants";

import styles from "./RxInfoViewDetails.module.scss";
import SelectDisabled from "../selectDisabled/SelectDisabled";
import { getOrderRxInfoDetails } from "@/service/virtualOptician.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const initialRxData: ParsedRxDataDTO = {
  LabRx: null,
  RequestedRx: null,
};

const RxInfoViewDetails = (props: RxInfoViewDetailsDTO) => {
  const { handleClose, orderId } = props;
  const { showSnackBar } = useSnackBar();

  const [rxInfoData, setRxInfoData] = useState<ParsedRxDataDTO | null>(null);

  const getRxInfoDetailsHandler = useCallback(() => {
    const userId = localStorage?.getItem("userId");
    if (userId && orderId) {
      getOrderRxInfoDetails(orderId)
        .then((res) => {
          const data = res?.data?.Result;
          const { RequestedRx, LabRx } = data;
          const mappedData = { ...initialRxData };
          if (!!RequestedRx && RequestedRx.length > 0) {
            mappedData.RequestedRx = {
              leftEye: RequestedRx.find(
                (item: RxEyeDTO) => item.Eye === "Left"
              ) as RxEyeDTO,
              rightEye: RequestedRx.find(
                (item: RxEyeDTO) => item.Eye === "Right"
              ) as RxEyeDTO,
            };
          }
          if (!!LabRx && LabRx.length > 0) {
            mappedData.LabRx = {
              leftEye: LabRx.find(
                (item: RxEyeDTO) => item.Eye === "Left"
              ) as RxEyeDTO,
              rightEye: LabRx.find(
                (item: RxEyeDTO) => item.Eye === "Right"
              ) as RxEyeDTO,
            };
          }
          setRxInfoData(mappedData);
        })
        .catch((err) => {
          showSnackBar(
            err?.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderId]);

  useEffect(() => {
    getRxInfoDetailsHandler();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [getRxInfoDetailsHandler]);

  return (
    <Box className={styles.rxInfoContentWrapper}>
      <Box className={styles.closeIconWrapper}>
        <Box className={styles.rxInfoModalHeader}>
          {RxInfoViewDetailsConstant.RXINFO}
        </Box>
        <IconButton onClick={handleClose}>
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </IconButton>
      </Box>
      <Box className={styles.tableWrapper}>
        <Box className={styles.tableTitleWrapper}>
          {RxInfoViewDetailsConstant.REQESTED_RX}
        </Box>
        <Table>
          <TableHead className={styles.rxInfoTableHead}>
            <TableRow className={styles.rxInfoTableRow}>
              <TableCell className={`${styles.tableWidth}`}></TableCell>
              {RxInfoDetailsHeader.map((item) => {
                return (
                  <TableCell key={item.name} className={`${styles.tableWidth}`}>
                    <div className={styles.tableHeading}>
                      <p className={styles.headingTitle}>{item.name}</p>
                    </div>
                  </TableCell>
                );
              })}
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow className={styles.tableDataRow}>
              <TableCell
                className={`${styles.tableWidth} ${styles.rowHeading}`}
              >
                Right
              </TableCell>
              <TableCell className={`${styles.tableWidth} `}>
                <SelectDisabled
                  value={
                    rxInfoData?.RequestedRx?.rightEye?.Sphere
                      ? rxInfoData.RequestedRx.rightEye.Sphere
                      : null
                  }
                />
              </TableCell>
              <TableCell className={`${styles.tableWidth} `}>
                <SelectDisabled
                  value={
                    rxInfoData?.RequestedRx?.rightEye?.Cylinder
                      ? rxInfoData.RequestedRx.rightEye.Cylinder
                      : null
                  }
                />
              </TableCell>
              <TableCell className={`${styles.tableWidth} `}>
                <SelectDisabled
                  value={
                    rxInfoData?.RequestedRx?.rightEye?.Axis
                      ? rxInfoData.RequestedRx.rightEye.Axis
                      : null
                  }
                />
              </TableCell>
              <TableCell className={`${styles.tableWidth} `}>
                <SelectDisabled
                  value={
                    rxInfoData?.RequestedRx?.rightEye?.Add
                      ? rxInfoData.RequestedRx.rightEye.Add
                      : null
                  }
                />
              </TableCell>

              {!!rxInfoData?.RequestedRx?.rightEye?.Pin ? (
                <TableCell className={`${styles.tableWidth} `}>
                  <SelectDisabled value={rxInfoData.RequestedRx.rightEye.Pin} />
                  <SelectDisabled value={"In"} />
                </TableCell>
              ) : (
                <TableCell className={`${styles.tableWidth} `}>
                  <SelectDisabled
                    value={
                      rxInfoData?.RequestedRx?.rightEye?.Pout
                        ? rxInfoData.RequestedRx.rightEye.Pout
                        : null
                    }
                  />
                  <SelectDisabled
                    value={
                      rxInfoData?.RequestedRx?.rightEye?.Pout ? "Out" : null
                    }
                  />
                </TableCell>
              )}
              {!!rxInfoData?.RequestedRx?.rightEye?.Pup ? (
                <TableCell className={`${styles.tableWidth} `}>
                  <SelectDisabled value={rxInfoData.RequestedRx.rightEye.Pup} />
                  <SelectDisabled value={"Up"} />
                </TableCell>
              ) : (
                <TableCell className={`${styles.tableWidth} `}>
                  <SelectDisabled
                    value={
                      rxInfoData?.RequestedRx?.rightEye?.Pdown
                        ? rxInfoData.RequestedRx.rightEye.Pdown
                        : null
                    }
                  />
                  <SelectDisabled
                    value={
                      rxInfoData?.RequestedRx?.rightEye?.Pdown ? "Down" : null
                    }
                  />
                </TableCell>
              )}
              <TableCell className={`${styles.tableWidth}`}>
                <SelectDisabled
                  value={
                    rxInfoData?.RequestedRx?.rightEye?.MonoPd
                      ? rxInfoData.RequestedRx.rightEye.MonoPd
                      : null
                  }
                />
              </TableCell>
            </TableRow>

            {/*RequestedRx Left Eye */}
            <TableRow className={styles.tableDataRow}>
              <TableCell
                className={`${styles.tableWidth} ${styles.rowHeading}`}
              >
                Left
              </TableCell>
              <TableCell className={`${styles.tableWidth} `}>
                <SelectDisabled
                  value={
                    rxInfoData?.RequestedRx?.leftEye?.Sphere
                      ? rxInfoData.RequestedRx.leftEye.Sphere
                      : null
                  }
                />
              </TableCell>
              <TableCell className={`${styles.tableWidth} `}>
                <SelectDisabled
                  value={
                    rxInfoData?.RequestedRx?.leftEye?.Cylinder
                      ? rxInfoData.RequestedRx.leftEye.Cylinder
                      : null
                  }
                />
              </TableCell>
              <TableCell className={`${styles.tableWidth} `}>
                <SelectDisabled
                  value={
                    rxInfoData?.RequestedRx?.leftEye?.Axis
                      ? rxInfoData.RequestedRx.leftEye.Axis
                      : null
                  }
                />
              </TableCell>
              <TableCell className={`${styles.tableWidth} `}>
                <SelectDisabled
                  value={
                    rxInfoData?.RequestedRx?.leftEye?.Add
                      ? rxInfoData.RequestedRx.leftEye.Add
                      : null
                  }
                />
              </TableCell>

              {!!rxInfoData?.RequestedRx?.leftEye?.Pin ? (
                <TableCell className={`${styles.tableWidth} `}>
                  <SelectDisabled value={rxInfoData.RequestedRx.leftEye.Pin} />
                  <SelectDisabled value={"In"} />
                </TableCell>
              ) : (
                <TableCell className={`${styles.tableWidth} `}>
                  <SelectDisabled
                    value={
                      rxInfoData?.RequestedRx?.leftEye?.Pout
                        ? rxInfoData.RequestedRx.leftEye.Pout
                        : null
                    }
                  />
                  <SelectDisabled
                    value={
                      rxInfoData?.RequestedRx?.leftEye?.Pout ? "Out" : null
                    }
                  />
                </TableCell>
              )}
              {!!rxInfoData?.RequestedRx?.leftEye?.Pup ? (
                <TableCell className={`${styles.tableWidth} `}>
                  <SelectDisabled value={rxInfoData.RequestedRx.leftEye.Pup} />
                  <SelectDisabled value={"Up"} />
                </TableCell>
              ) : (
                <TableCell className={`${styles.tableWidth} `}>
                  <SelectDisabled
                    value={
                      rxInfoData?.RequestedRx?.leftEye?.Pdown
                        ? rxInfoData.RequestedRx.leftEye.Pdown
                        : null
                    }
                  />
                  <SelectDisabled
                    value={
                      rxInfoData?.RequestedRx?.leftEye?.Pdown ? "Down" : null
                    }
                  />
                </TableCell>
              )}
              <TableCell className={`${styles.tableWidth} `}>
                <SelectDisabled
                  value={
                    rxInfoData?.RequestedRx?.leftEye?.MonoPd
                      ? rxInfoData.RequestedRx.leftEye.MonoPd
                      : null
                  }
                />
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
        {/* LabRx data */}
        <Box className={styles.tableTitleWrapper}>
          {RxInfoViewDetailsConstant.LAB_RX}
          {!rxInfoData?.LabRx ? " (Pending)" : ""}
        </Box>
        <Table className={styles.rxInfoTable}>
          <TableHead className={styles.rxInfoTableHead}>
            <TableRow className={styles.rxInfoTableRow}>
              <TableCell className={`${styles.tableWidth}`}></TableCell>
              {RxInfoDetailsHeader.map((item) => {
                return (
                  <TableCell key={item.name} className={`${styles.tableWidth}`}>
                    <div className={styles.tableHeading}>
                      <p className={styles.headingTitle}>{item.name}</p>
                    </div>
                  </TableCell>
                );
              })}
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow className={styles.tableDataRow}>
              <TableCell
                className={`${styles.tableWidth} ${styles.rowHeading}`}
              >
                Right
              </TableCell>
              <TableCell className={`${styles.tableWidth} `}>
                <SelectDisabled
                  value={
                    rxInfoData?.LabRx?.rightEye?.Sphere
                      ? rxInfoData.LabRx.rightEye.Sphere
                      : null
                  }
                />
              </TableCell>
              <TableCell className={`${styles.tableWidth} `}>
                <SelectDisabled
                  value={
                    rxInfoData?.LabRx?.rightEye?.Cylinder
                      ? rxInfoData.LabRx.rightEye.Cylinder
                      : null
                  }
                />
              </TableCell>
              <TableCell className={`${styles.tableWidth} `}>
                <SelectDisabled
                  value={
                    rxInfoData?.LabRx?.rightEye?.Axis
                      ? rxInfoData.LabRx.rightEye.Axis
                      : null
                  }
                />
              </TableCell>
              <TableCell className={`${styles.tableWidth} `}>
                <SelectDisabled
                  value={
                    rxInfoData?.LabRx?.rightEye?.Add
                      ? rxInfoData.LabRx.rightEye.Add
                      : null
                  }
                />
              </TableCell>

              {!!rxInfoData?.LabRx?.rightEye?.Pin ? (
                <TableCell className={`${styles.tableWidth} `}>
                  <SelectDisabled value={rxInfoData.LabRx.rightEye.Pin} />
                  <SelectDisabled value={"In"} />
                </TableCell>
              ) : (
                <TableCell className={`${styles.tableWidth} `}>
                  <SelectDisabled
                    value={
                      rxInfoData?.LabRx?.rightEye?.Pout
                        ? rxInfoData.LabRx.rightEye.Pout
                        : null
                    }
                  />
                  <SelectDisabled
                    value={rxInfoData?.LabRx?.rightEye?.Pout ? "Out" : null}
                  />
                </TableCell>
              )}
              {!!rxInfoData?.LabRx?.rightEye?.Pup ? (
                <TableCell className={`${styles.tableWidth} `}>
                  <SelectDisabled value={rxInfoData.LabRx.rightEye.Pup} />
                  <SelectDisabled value={"Up"} />
                </TableCell>
              ) : (
                <TableCell className={`${styles.tableWidth} `}>
                  <SelectDisabled
                    value={
                      rxInfoData?.LabRx?.rightEye?.Pdown
                        ? rxInfoData.LabRx.rightEye.Pdown
                        : null
                    }
                  />
                  <SelectDisabled
                    value={rxInfoData?.LabRx?.rightEye?.Pdown ? "Down" : null}
                  />
                </TableCell>
              )}
              <TableCell className={`${styles.tableWidth} `}>
                <SelectDisabled
                  value={
                    rxInfoData?.LabRx?.rightEye?.MonoPd
                      ? rxInfoData.LabRx.rightEye.MonoPd
                      : null
                  }
                />
              </TableCell>
            </TableRow>

            {/*LabRx Left Eye */}
            <TableRow className={styles.tableDataRow}>
              <TableCell
                className={`${styles.tableWidth} ${styles.rowHeading}`}
              >
                Left
              </TableCell>
              <TableCell className={`${styles.tableWidth} `}>
                <SelectDisabled
                  value={
                    rxInfoData?.LabRx?.leftEye?.Sphere
                      ? rxInfoData.LabRx.leftEye.Sphere
                      : null
                  }
                />
              </TableCell>
              <TableCell className={`${styles.tableWidth} `}>
                <SelectDisabled
                  value={
                    rxInfoData?.LabRx?.leftEye?.Cylinder
                      ? rxInfoData.LabRx.leftEye.Cylinder
                      : null
                  }
                />
              </TableCell>
              <TableCell className={`${styles.tableWidth} `}>
                <SelectDisabled
                  value={
                    rxInfoData?.LabRx?.leftEye?.Axis
                      ? rxInfoData.LabRx.leftEye.Axis
                      : null
                  }
                />
              </TableCell>
              <TableCell className={`${styles.tableWidth} `}>
                <SelectDisabled
                  value={
                    rxInfoData?.LabRx?.leftEye?.Add
                      ? rxInfoData.LabRx.leftEye.Add
                      : null
                  }
                />
              </TableCell>
              {!!rxInfoData?.LabRx?.leftEye?.Pin ? (
                <TableCell className={`${styles.tableWidth} `}>
                  <SelectDisabled value={rxInfoData.LabRx.leftEye.Pin} />
                  <SelectDisabled value={"In"} />
                </TableCell>
              ) : (
                <TableCell className={`${styles.tableWidth} `}>
                  <SelectDisabled
                    value={
                      rxInfoData?.LabRx?.leftEye?.Pout
                        ? rxInfoData.LabRx.leftEye.Pout
                        : null
                    }
                  />
                  <SelectDisabled
                    value={rxInfoData?.LabRx?.leftEye?.Pout ? "Out" : null}
                  />
                </TableCell>
              )}
              {!!rxInfoData?.LabRx?.leftEye?.Pup ? (
                <TableCell className={`${styles.tableWidth} `}>
                  <SelectDisabled value={rxInfoData.LabRx.leftEye.Pup} />
                  <SelectDisabled value={"Up"} />
                </TableCell>
              ) : (
                <TableCell className={`${styles.tableWidth} `}>
                  <SelectDisabled
                    value={
                      rxInfoData?.LabRx?.leftEye?.Pdown
                        ? rxInfoData.LabRx.leftEye.Pdown
                        : null
                    }
                  />
                  <SelectDisabled
                    value={rxInfoData?.LabRx?.leftEye?.Pdown ? "Down" : null}
                  />
                </TableCell>
              )}
              <TableCell className={`${styles.tableWidth} `}>
                <SelectDisabled
                  value={
                    rxInfoData?.LabRx?.leftEye?.MonoPd
                      ? rxInfoData.LabRx.leftEye.MonoPd
                      : null
                  }
                />
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </Box>
    </Box>
  );
};

export default RxInfoViewDetails;
