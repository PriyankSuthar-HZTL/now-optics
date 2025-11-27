import React, { FunctionComponent } from "react";
import { OperationProcessTableHeader } from "@/constants/Operation_Process.constants";
import printerIcon from "@root/assets/Images/icons/printer.svg";
import orderShippedIcon from "@root/assets/Images/icons/carbon_delivery-parcel.svg";
import {
  AlertColor,
  Box,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Tooltip,
} from "@mui/material";
import style from "./OperationCommand.module.scss";
import { formatDate } from "@root/host/src/utils/common.utils";
import {
  CommonConstants,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import Image from "next/image";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { SelectedStoreDTO } from "@/types/operationProcess.types";
import { useSnackBar } from "@/context/SnackbarContext";
import { OperationCommandTableProp } from "@/types/operationCommand.types";
import TrackingIcon from "@root/assets/Images/icons/Tracking.svg";
import Link from "next/link";
import IconView from "@root/assets/Images/icons/icon-view.svg";
import RefundIcon from "@root/assets/Images/icons/refund.svg";
import Dollar from "@root/assets/Images/icons/usdollarIcon.svg";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { GetAdvancedSearchData } from "@/service/getDataForOperationCommandCenter";
import { AdvancedSearchFormPayloadType } from "@root/host/src/types/AdvancedSearchForm.types";
import exchangeIcon from "@root/assets/Images/icons/exchange.svg";
import { orderTypeCode } from "@root/host/src/constants/order-common.constant";
import { useRouter } from "next/router";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

function OperationCommandTableContainer({
  handleRequestSort,
  orderBy,
  order,
  handleFilterClick,
  gridData,
  setStatusModalOpen,
  isEditMount,
  setEditMountModalOpen,
  setSelectedData,
  isJobTraceModal,
  isJobTransferModal,
  setJobModalOpen,
  setTraceModalOpen,
  isPrint,
  setSelectedStore,
  setOrderNumber,
  loading,
  getLensAndFrameDetails,
  setDamageLensModalOpen,
  setModalOpen,
  onViewReceipt,
  handlePrintAllJobSheet,
  setOpenAlert,
  setRefundModal,
  setPaymentsModal,
  isRefundPermission,
  paymentOrderGroup,
  paymentDetails,
  canViewReceipt,
  canPrintReceipt,
  isAlert,
  selectedData,
  setRemakeExchangeModal,
  setChangeShippingModeModalOpen,
  handleRXIconClick,
  canViewRX,
  handleHistory,
}: OperationCommandTableProp) {
  const { showSnackBar } = useSnackBar();
  const router = useRouter();
  const [anchorEl2, setAnchorEl2] = React.useState<null | HTMLElement>(null);
  const [isAriaHasPopup, setIsAriaHasPopup] = React.useState<boolean>(false);
  const open = Boolean(anchorEl2);
  const handleClose = () => {
    setAnchorEl2(null);
  };
  const handleClick = (
    event: React.MouseEvent<HTMLButtonElement>,
    row: any
  ) => {
    setAnchorEl2(event.currentTarget);
    setSelectedData(row);
    setIsAriaHasPopup(
      event.currentTarget.getAttribute("ariaExpanded") === "true" ? true : false
    );
  };
  const getPatientData = async (patientId: string) => {
    const payload: AdvancedSearchFormPayloadType = {
      Id: patientId,
      FirstName: null,
      LastName: null,
      Dob: null,
      Email: null,
      PhoneNumber: {
        isdcode: "",
        phonenumber: null,
      },
    };

    await GetAdvancedSearchData(payload)
      .then((res) => {
        const { Result } = res.data;

        const patientDetails: AdvancedSearchFormPayloadType = {
          Id: Result[0]?.Id,
          FirstName: Result[0]?.FirstName,
          LastName: Result[0]?.LastName,
          Dob: Result[0]?.Dob,
          Email: Result[0]?.Email,
          PhoneNumber: {
            isdcode: Result[0]?.IsdCode,
            phonenumber: Result[0]?.PhoneNumber,
          },
        };

        localStorage.setItem(
          "CurrentSelectedPatient",
          JSON.stringify(patientDetails)
        );
      })
      .catch((err) => {
        localStorage.removeItem("CurrentSelectedPatient");
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };
  const getOrderTypeId = (orderType: string) => {
    let orderTypeId: number = 0;
    switch (orderType) {
      case "Spectacle":
        orderTypeId = orderTypeCode["SPECTACLE"].id;
        break;
      case "Contact Lens":
        orderTypeId = orderTypeCode["CONTACT"].id;
        break;
      case "Exam":
        orderTypeId = orderTypeCode["EXAM"].id;
        break;
      case "OTC":
        orderTypeId = orderTypeCode["OTC"].id;
        break;
      case "Loyalty Club":
        orderTypeId = orderTypeCode["LOYALTY_CLUB"].id;
        break;
      default:
        break;
    }
    return orderTypeId;
  };
  const exchangeHandler = (key: string = "") => {
    getPatientData(selectedData?.PatientId.toString() || "");
    switch (key) {
      case "Warranty":
        let orderTypeId: number = getOrderTypeId(selectedData?.OrderType || "");
        router.push(
          `/patient/warranty?menuType=warranty_order&patientId=${
            selectedData?.PatientId
          }&orderId=${selectedData?.Id || 0}&OrderNumber=${
            selectedData?.OrderNumber || ""
          }&OrderType=${
            selectedData?.OrderType === "Spectacle" ? true : false
          }&StoreId=${selectedData?.StoreId}&OrderTypeId=${orderTypeId}`
        );
        break;
      case "remake_exchange":
        setRemakeExchangeModal(true);
        break;
      default:
        break;
    }
    setAnchorEl2(null);
  };

  return (
    <TableContainer sx={{ overflow: "auto" }}>
      <Table sx={{ minWidth: 500 }}>
        <TableHead>
          <TableRow>
            {OperationProcessTableHeader.map((header, index) => {
              const headerNameSplit = header.name.split(" ");

              return (
                <TableCell
                  sx={{ width: header.width }}
                  key={index}
                  className="tableHeadContent"
                >
                  <div className="textIconWrapper">
                    {header.id !== "Action" ? (
                      <div className={style.tableIconWrapper}>
                        {header.isSort ? <div
                          role="button"
                          onClick={(e) => handleRequestSort(e, header.id)}
                          className="tableHeadIcons"
                        >
                          <TableSortLabel
                            active={orderBy === header.id}
                            direction={orderBy === header.id ? order : "asc"}
                          >
                            <div className="tableHeadText">
                              {headerNameSplit.map((part, index) => (
                                <div key={index}>
                                  {part}
                                  {index !== headerNameSplit.length - 1 && (
                                    <br />
                                  )}
                                </div>
                              ))}
                            </div>
                          </TableSortLabel>
                        </div> : <div
                          role="button"
                          className="tableHeadIcons"
                        >
                          <div className="tableHeadText">
                            {headerNameSplit.map((part, index) => (
                              <div key={index}>
                                {part}
                                {index !== headerNameSplit.length - 1 && (
                                  <br />
                                )}
                              </div>
                            ))}
                          </div>
                        </div>}
                        {header.id !== "OrderDate" &&
                        header.id !== "NowLensSku" &&
                        header.id !== "CurrentOrderStatusTimeStamp" ? (
                          <div
                            role="button"
                            onClick={(e) => handleFilterClick(e, header, index, header.defaultFilterOption)}
                            style={{ alignItems: "center" }}
                          >
                            <IconSVG
                              width="20"
                              height="16"
                              viewBox="0 0 20 16"
                              fill="#7B7E7B"
                              name="filter_solid_icon"
                            />
                          </div>
                        ) : null}
                      </div>
                    ) : (
                      <div className="tableHeadText">
                        {headerNameSplit.map((part, index) => (
                          <div key={index}>
                            {part}
                            {index !== headerNameSplit.length - 1 && <br />}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </TableCell>
              );
            })}
          </TableRow>
        </TableHead>

        {gridData && gridData.length ? (
          <TableBody>
            {gridData.map((row, index) => {
              const stringWithBreaks = row.NowLensSku
                ? row.NowLensSku.split(",").join(",<br>")
                : undefined;
              return (
                <TableRow key={index}>
                  <TableCell className="tableRowContent">
                    {row.PatientId}
                  </TableCell>
                  <TableCell
                    className="tableRowContent"
                    sx={{ cursor: "pointer" }}
                  >
                    <Link
                      href={`/patient/${row.PatientId}?tabPanelSelectedIndex=5`}
                      target="_blank"
                      style={{ width: row.IsFlagShown ? "70%" : "100%" }}
                      className={style.patientNameField}
                    >
                      {row.OrderNumber}
                    </Link>
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {formatDate(row.OrderDate)}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    <Box
                      className={style.patientNameField}
                      sx={{ cursor: "pointer" }}
                    >
                      <Link
                        href={`/patient/${row.PatientId}?tabPanelSelectedIndex=0, `}
                        target="_blank"
                        style={{ width: row.IsFlagShown ? "70%" : "100%" }}
                        className={style.patientName}
                      >
                        {row.PatientName}
                      </Link>

                      {row.IsFlagShown ? (
                        <div
                          className={style.flagIconWrapper}
                          onClick={() => {
                            if (row.IsFlagShown && isAlert) {
                              setOpenAlert(true);
                              setSelectedData(row);
                            }
                          }}
                        >
                          <div className={style.flagIcon}>
                            <IconSVG
                              width="19"
                              height="18"
                              viewBox="0 0 19 18"
                              fill="#D53E0E"
                              name="solid_flag_icon"
                            />
                          </div>
                        </div>
                      ) : null}
                    </Box>
                  </TableCell>
                  <TableCell
                    className={`tableRowContent ${style.anchorColumn}`}
                    sx={{
                      cursor: "pointer",
                    }}
                    onClick={() => {
                      const isCDC: boolean = Boolean(
                        Number(localStorage.getItem("isCDCUser"))
                      );
                      if (isCDC) {
                        setSelectedData(row);
                        handleHistory();
                      } else {
                        setStatusModalOpen(true);
                        setSelectedData(row);
                      }
                    }}
                  >
                    {row.StatusName
                      ? row.StatusName.replace(/([a-z])([A-Z])/g, "$1 $2")
                      : "NA"}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {row.CurrentOrderStatusTimeStamp
                      ? formatDate(row.CurrentOrderStatusTimeStamp)
                      : "NA"}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {row.OrderType}
                  </TableCell>
                  <TableCell
                    className={`tableRowContent ${
                      Boolean(row.ShowScanDamageModal) ? style.anchorColumn : ""
                    }`}
                    onClick={() => {
                      if (Boolean(row.ShowScanDamageModal)) {
                        setSelectedData(row);
                        getLensAndFrameDetails(row.Id.toString());
                        if (row.ShowScanDamageModal === "DM") {
                          setDamageLensModalOpen(true);
                        } else if (row.ShowScanDamageModal === "SC") {
                          setModalOpen(true);
                        }
                      }
                    }}
                    sx={{
                      cursor: Boolean(row.ShowScanDamageModal)
                        ? "pointer"
                        : "auto",
                    }}
                  >
                    {row.StatusCode === "LSO" && (
                      <Tooltip
                        title="Lens scan is disabled until the status is not 'Pending Lens scan'"
                        arrow
                      >
                        {stringWithBreaks ? (
                          <div
                            dangerouslySetInnerHTML={{
                              __html: stringWithBreaks,
                            }}
                          />
                        ) : (
                          <div>NA</div>
                        )}
                      </Tooltip>
                    )}

                    {row.StatusCode !== "LSO" &&
                      (stringWithBreaks ? (
                        <div
                          dangerouslySetInnerHTML={{
                            __html: stringWithBreaks,
                          }}
                        />
                      ) : (
                        "NA"
                      ))}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {row.Category}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {row.EmployeeName}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {CommonConstants.CURRENCY}
                    {row.NetSales.toFixed(2)}
                  </TableCell>

                  <TableCell className="tableRowContent">
                    <div
                      className="actionIconWrapper"
                      style={{
                        width: "100%",
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      <div key={"key-" + row.Id}>
                        {(row?.IsAllowedForRemakeExchange ||
                          row?.IsAllowedForWarranty) && (
                          <Button
                            style={{ padding: "0px" }}
                            id={"basic-button" + row.Id}
                            aria-controls={
                              open ? "basic-menu" + row.Id : undefined
                            }
                            aria-haspopup={isAriaHasPopup ? "true" : undefined}
                            aria-expanded={open ? "true" : undefined}
                            onClick={(e) => handleClick(e, row)}
                          >
                            <Tooltip title="Exchange">
                              <Image
                                src={exchangeIcon}
                                alt={"Exchange" + row.Id}
                                height={20}
                                width={16}
                                className={style.viewImageStyle}
                              />
                            </Tooltip>
                          </Button>
                        )}
                      </div>
                      <Menu
                        id={"basic-menu" + row.Id}
                        anchorEl={anchorEl2}
                        open={open && selectedData?.Id === row?.Id}
                        onClose={handleClose}
                        MenuListProps={{
                          "aria-labelledby": "basic-button" + row.Id,
                        }}
                      >
                        {row?.IsAllowedForWarranty && (
                          <MenuItem
                            onClick={() => exchangeHandler("Warranty")}
                            className={style.menuClassProductOrder}
                          >
                            Warranty
                          </MenuItem>
                        )}
                        {row?.IsAllowedForRemakeExchange && (
                          <MenuItem
                            key={"key-remake" + row.Id}
                            onClick={() => exchangeHandler("remake_exchange")}
                            className={style.menuClassProductOrder}
                          >
                            Remake/Exchange
                          </MenuItem>
                        )}
                      </Menu>
                      <div>
                        {isEditMount && row.IsPoforder ? (
                          <Tooltip title="Edit Mount" arrow>
                            <IconButton
                              onClick={() => {
                                if (
                                  row.IsPoforder &&
                                  row.OrderType === "Spectacle"
                                ) {
                                  setEditMountModalOpen(true);
                                  setSelectedData(row);
                                } else {
                                  showSnackBar(
                                    "User can only modify the mount for POF/Spectacle orders",
                                    SNACKBAR_COLOR_TYPE.ERROR as AlertColor
                                  );
                                }
                              }}
                            >
                              <IconSVG
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="#7B7E7B"
                                name="next_cam_icon"
                              />
                            </IconButton>
                          </Tooltip>
                        ) : null}
                      </div>
                      <div>
                        {Boolean(row.ShowTransferJobButton) ||
                        (Boolean(row.ShowTransferTraceButton) &&
                          (isJobTraceModal || isJobTransferModal)) ? (
                          <Tooltip title="Transfer" arrow>
                            <IconButton
                              onClick={() => {
                                setSelectedData(row);
                                if (row.ShowTransferJobButton) {
                                  setJobModalOpen(true);
                                } else if (row.ShowTransferTraceButton) {
                                  setTraceModalOpen(true);
                                }
                              }}
                            >
                              <IconSVG
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="#7B7E7B"
                                fillRule="evenodd"
                                clipRule="evenodd"
                                name="round_solid_transfer_icon"
                              />
                            </IconButton>
                          </Tooltip>
                        ) : null}
                      </div>
                      <div>
                        {isPrint && Boolean(row.ShowPrintButton) && (
                          <Tooltip title="Print" arrow>
                            <IconButton
                              onClick={() => {
                                const store: SelectedStoreDTO = JSON.parse(
                                  localStorage.getItem(
                                    "selectedStore"
                                  ) as string
                                );
                                setSelectedData(row);
                                if (store) {
                                  setSelectedStore(store.Id.toString());
                                }
                                setOrderNumber(row.OrderNumber.toString());
                              }}
                            >
                              <Image
                                src={printerIcon}
                                alt="print"
                                height={24}
                                width={24}
                                className={style.viewImageStyle}
                              />
                            </IconButton>
                          </Tooltip>
                        )}
                      </div>
                      <div>
                        {row?.RxPaperCaptureId &&
                          canViewRX &&
                          Boolean(row.ShowTransferDownloadButton) && (
                            <Tooltip
                              title="Print Order RX"
                              arrow
                              onClick={() => {
                                setSelectedData(row);
                                handleRXIconClick(
                                  row?.RxPaperCaptureId?.toString() || "",
                                  false
                                );
                              }}
                            >
                              <IconButton>
                                <IconSVG
                                  width="24"
                                  height="24"
                                  viewBox="0 0 24 24"
                                  fill="#7B7E7B"
                                  name="rx_icon"
                                />
                              </IconButton>
                            </Tooltip>
                          )}
                      </div>
                      <div>
                        {row.UpsTrackingURL && (
                          <Tooltip title="Track Order" arrow>
                            <Link
                              href={`https://www.ups.com/track?loc=&tracknum=${row.UpsTrackingURL}&requester=WT/trackdetails`}
                              target="_blank"
                            >
                              <Image
                                src={TrackingIcon}
                                width={24}
                                height={24}
                                alt=""
                              />
                            </Link>
                          </Tooltip>
                        )}
                      </div>
                      <div>
                        {canViewReceipt && (
                          <Tooltip
                            title="Print Receipt"
                            arrow
                            onClick={() =>
                              onViewReceipt(row?.OrderGroupId, true)
                            }
                          >
                            <IconButton>
                              <Image
                                src={IconView}
                                alt="view"
                                height={24}
                                width={24}
                                className={style.viewImageStyle}
                              />
                            </IconButton>
                          </Tooltip>
                        )}
                      </div>
                      <div>
                        {canPrintReceipt && (
                          <Tooltip
                            title="Download All Jobsheets"
                            arrow
                            onClick={() =>
                              handlePrintAllJobSheet(row?.OrderGroupId)
                            }
                          >
                            <IconButton>
                              <IconSVG
                                width="24"
                                height="24"
                                viewBox="0 0 512 512"
                                fill="#7B7E7B"
                                name="file_download_icon"
                              />
                            </IconButton>
                          </Tooltip>
                        )}
                      </div>
                      <div>
                        {isRefundPermission ? (
                          <Tooltip title="Refund">
                            <Image
                              src={RefundIcon}
                              alt="refund"
                              height={24}
                              width={24}
                              onClick={() =>
                                setRefundModal({
                                  id: row?.OrderGroupId,
                                  open: true,
                                })
                              }
                              className={`${style.viewImageStyle} ${style.refundIcon}`}
                            />
                          </Tooltip>
                        ) : null}
                      </div>
                      <div>
                        {paymentOrderGroup && paymentDetails ? (
                          <Tooltip title="Payments">
                            <Image
                              src={Dollar}
                              alt="printer"
                              height={24}
                              width={24}
                              className={style.viewImageStyle}
                              onClick={() =>
                                setPaymentsModal({
                                  open: true,
                                  id: row?.OrderGroupId,
                                })
                              }
                            />
                          </Tooltip>
                        ) : null}
                      </div>
                      {(row.CanBeShippedToPatient ||
                        row.CanBeShippedToStore) && (
                        <div>
                          <Tooltip title="Change Shipping Mode">
                            <Image
                              src={orderShippedIcon}
                              alt="orderShipped"
                              height={24}
                              width={24}
                              className={style.viewImageStyle}
                              onClick={() => {
                                setSelectedData(row);
                                setChangeShippingModeModalOpen(true);
                              }}
                            />
                          </Tooltip>
                        </div>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        ) : (
          <TableBody>
            {" "}
            <TableRow
              sx={{
                "&:last-child td, &:last-child th": { border: 0 },
              }}
            >
              <TableCell colSpan={6}>
                <Box component="text" className="noRecordFoundTxt">
                  {loading ? "Loading..." : "No record found"}
                </Box>
              </TableCell>
            </TableRow>
          </TableBody>
        )}
      </Table>
    </TableContainer>
  );
}

export default OperationCommandTableContainer;
