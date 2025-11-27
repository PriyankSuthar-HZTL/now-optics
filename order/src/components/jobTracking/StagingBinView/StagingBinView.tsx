import React, { FunctionComponent, useEffect, useState } from "react";
import style from "./StagingBinView.module.scss";
import {
  Alert,
  AlertColor,
  Box,
  Button,
  Collapse,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
} from "@mui/material";
import { GetOrderStagingBinView } from "@/service/staging-bin-view.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  LOADING_TEXT,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import {
  BinTrayNumbers,
  Message,
  Result,
} from "@/types/staging-bin-view.types";
import AddNewBin from "./Add New/AddNewBin";
import dynamic from "next/dynamic";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";
import { links } from "@/constants/StagingBinView.constants";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import usePermission from "@root/host/src/hooks/usePermission";
import Permissions from "@/constants/stagingBinView.permission.constants";
import useAxiosLoader from "@/hooks/useAxiosLoader";

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

export default function StagingBinView() {
  const isLoading = useAxiosLoader();
  const { showSnackBar } = useSnackBar();
  const [stagingBinViewData, setStagingBinViewData] = useState<Result>();
  const [addNewBin, setAddNewBin] = useState<boolean>(false);
  const [isDeleteMode, setIsDeleteMode] = useState<boolean>(false);

  const handleAddNewBinModalOpen = () => {
    setIsDeleteMode(false);
    setAddNewBin(true);
  };

  const handleDeleteModalOpen = () => {
    setIsDeleteMode(true);
    setAddNewBin(true);
  };

  const getStagingBinViewData = async () => {
    GetOrderStagingBinView()
      .then((res) => {
        const data = res?.data?.Result;
        setStagingBinViewData(data);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };
  useEffect(() => {
    getStagingBinViewData();
  }, []);

  const [binTrayNumbers, setBinTrayNumbers] = useState<BinTrayNumbers>({});
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    if (stagingBinViewData) {
      const updatedBinTrayNumbers: BinTrayNumbers = {};
      stagingBinViewData.Bins.forEach((bin) => {
        const ordersWithBinName = bin.Orders.map((order) => ({
          ...order,
          binName: bin.BinName,
        }));
        updatedBinTrayNumbers[bin.BinName] = ordersWithBinName;
      });
      setBinTrayNumbers(updatedBinTrayNumbers);
    }
  }, [stagingBinViewData]);

  const handleClose = (id: string) => {
    setMessages((prevAlerts) =>
      prevAlerts
        .map((alert) => (alert.id === id ? { ...alert, open: false } : alert))
        .filter((item) => item.id != id)
    );
  };

  const [isStagingBinViewAddPermission, isStagingBinViewsDeletePermission] =
    useAppSelector((state) =>
      GetPermissionConfig({
        ...state,
        permissionName: [
          Permissions.STAGING_BIN_VIEW.ADD,
          Permissions.STAGING_BIN_VIEW.DELETE,
        ],
      })
    ) as boolean[];

  usePermission({
    PAGE: Permissions.STAGING_BIN_VIEW.PAGE,
    TABS: [],
  });
  useEffect(() => {
    if (messages.length > 0) {
      const timeoutId = setTimeout(() => {
        setMessages([]);
      }, 20000);

      return () => {
        clearTimeout(timeoutId);
      };
    }
  }, [messages]);

  return (
    <>
      <Box className={style.stagingBinWrapper}>
        <Breadcrumb links={links} />
        <Box className={style.stagingBinContainer}>
          <Box className={`cardSection ${style.tableContainer}`}>
            <div className={style.warningContent}>
              {messages &&
                messages.length > 0 &&
                messages?.map((warnMessage) => (
                  <Collapse in={warnMessage.open} key={warnMessage.id}>
                    <Alert
                      severity="warning"
                      className={style.innerContent}
                      action={
                        <IconButton
                          style={{ marginBottom: "4px" }}
                          aria-label="close"
                          color="inherit"
                          size="small"
                          onClick={() => handleClose(warnMessage.id)}
                        >
                          <IconSVG
                            width="8"
                            height="8"
                            viewBox="0 0 16 16"
                            fill="var(--black)"
                            name="modal_cross"
                          />
                        </IconButton>
                      }
                      sx={{ mb: 2 }}
                    >
                      {`${warnMessage.message} \u00A0-\u00A0 ${warnMessage.id}`}
                    </Alert>
                  </Collapse>
                ))}
            </div>
            <Box className={style.stagingBinHeader}>
              <div className={style.headerLeft}>
                <div className={style.headerLeftItemContent}>
                  <div
                    className={style.content}
                    style={{
                      backgroundColor:
                        stagingBinViewData?.Categories?.["0 to 5 days"],
                    }}
                  ></div>
                  <div> 0 to 5 days</div>
                </div>
                <div className={style.headerLeftItemContent}>
                  <div
                    className={style.content}
                    style={{
                      backgroundColor:
                        stagingBinViewData?.Categories?.["6 to 10 days"],
                    }}
                  ></div>
                  <p>6 to 10 days</p>
                </div>{" "}
                <div className={style.headerLeftItemContent}>
                  <div
                    className={style.content}
                    style={{
                      backgroundColor:
                        stagingBinViewData?.Categories?.["11 to 15 days"],
                    }}
                  ></div>
                  <p>11 to 15 days</p>
                </div>{" "}
                <div className={style.headerLeftItemContent}>
                  <div
                    className={style.content}
                    style={{
                      backgroundColor:
                        stagingBinViewData?.Categories?.["16 to 20 days"],
                    }}
                  ></div>
                  <p>16 to 20 days</p>
                </div>
                <div className={style.headerLeftItemContent}>
                  <div
                    className={style.content}
                    style={{
                      backgroundColor:
                        stagingBinViewData?.Categories?.["21+ days"],
                    }}
                  ></div>
                  <p>21+ days</p>
                </div>
              </div>
              <Box className={style.headerRight}>
                {isStagingBinViewAddPermission && (
                  <Button
                    className={style.addButton}
                    onClick={handleAddNewBinModalOpen}
                  >
                    ADD New
                  </Button>
                )}
                <PrimaryModal
                  cstmStyle={"managedCareAddNewBillingClaimStatusModal"}
                  modalOpen={addNewBin}
                  setModalOpen={setAddNewBin}
                  modalInner={
                    <AddNewBin
                      setModalOpen={setAddNewBin}
                      isDeleteMode={isDeleteMode}
                      getStagingBinViewData={getStagingBinViewData}
                      messages={messages}
                      setMessages={setMessages}
                    />
                  }
                />
                {isStagingBinViewsDeletePermission && (
                  <Button
                    className={style.removeButton}
                    onClick={handleDeleteModalOpen}
                  >
                    Remove
                  </Button>
                )}
              </Box>
            </Box>
            <Box className={style.stagingBinBody}>
              <div className="iris_table">
                <TableContainer sx={{ overflow: "auto" }}>
                  <Table>
                    <TableHead>
                      <TableRow>
                        {stagingBinViewData &&
                          [-1, ...stagingBinViewData?.Numbers]?.map(
                            (item, index) => (
                              <TableCell
                                className="tableHeadContent"
                                key={index}
                                style={{ width: "50px" }}
                              >
                                <div className="textIconWrapper">
                                  <span className="tableHeadText">
                                    {item == -1 ? "" : item}
                                  </span>
                                </div>
                              </TableCell>
                            )
                          )}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {!isLoading && stagingBinViewData ? (
                        stagingBinViewData?.Alphabets?.map((item) =>
                          [
                            ...Array(
                              stagingBinViewData.CdcStagingBinOrderCapacity
                            ),
                          ].map((_, idx) => (
                            <TableRow key={idx}>
                              <TableCell className="tableRowContent">
                                {item}
                              </TableCell>
                              {[
                                ...stagingBinViewData?.Numbers?.sort(
                                  (a, b) => a - b
                                ),
                              ]?.map((rowData, ind) =>
                                binTrayNumbers[`${item}${rowData}`]?.[idx]
                                  ?.OrderNumber ? (
                                  <Tooltip
                                    key={ind}
                                    title={
                                      <div className={style.main}>
                                        <div className={style.mainContent}>
                                          <p>Order Number:</p>
                                          <p>{`${
                                            binTrayNumbers[
                                              `${item}${rowData}`
                                            ]?.[idx]?.OrderNumber
                                          }`}</p>
                                        </div>
                                        <div className={style.mainContent}>
                                          <p>Bin:</p>
                                          <p>{`${
                                            binTrayNumbers[
                                              `${item}${rowData}`
                                            ]?.[idx]?.binName
                                          }`}</p>
                                        </div>
                                        <div className={style.mainContent}>
                                          <p>Remarks:</p>
                                          <p>{`${
                                            binTrayNumbers[
                                              `${item}${rowData}`
                                            ]?.[idx]?.Remarks
                                          }`}</p>
                                        </div>
                                      </div>
                                    }
                                  >
                                    <TableCell
                                      key={ind}
                                      className="tableRowContent"
                                      style={{
                                        backgroundColor:
                                          binTrayNumbers[`${item}${rowData}`]?.[
                                            idx
                                          ]?.ColorCode,
                                      }}
                                    >
                                      {
                                        binTrayNumbers[`${item}${rowData}`]?.[
                                          idx
                                        ]?.TrayNumber
                                      }
                                    </TableCell>
                                  </Tooltip>
                                ) : (
                                  <TableCell
                                    key={ind}
                                    className="tableRowContent"
                                    style={{
                                      backgroundColor:
                                        binTrayNumbers[`${item}${rowData}`]?.[
                                          idx
                                        ]?.ColorCode,
                                    }}
                                  >
                                    {
                                      binTrayNumbers[`${item}${rowData}`]?.[idx]
                                        ?.TrayNumber
                                    }
                                  </TableCell>
                                )
                              )}
                            </TableRow>
                          ))
                        )
                      ) : (
                        <TableRow
                          sx={{
                            "&:last-child td, &:last-child th": { border: 0 },
                          }}
                        >
                          <TableCell colSpan={6}>{LOADING_TEXT}</TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </div>
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
}
