import Image from "next/image";
import dynamic from "next/dynamic";
import dayjs from "dayjs";
import React, { FunctionComponent, useEffect } from "react";

import PrintIcon from "@root/assets/Images/icons/printIcon.svg";
import Switch from "@mui/material/Switch";
import { AlertColor } from "@mui/material";
import { PreferenceTableHeader } from "../../../constants/patientCommunication.constants";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  PreferenceType,
  UpdateMarketPayload,
} from "@/types/communication.types";
import {
  getPatientPreference,
  updateMarketMessage,
} from "@/service/communication.service";
import {
  SNACKBAR_COLOR_TYPE,
  DATE_TIME_FORMAT,
  NO_RECORD_FOUND,
  LOADING,
} from "@root/host/src/constants/common.constants";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
} from "@mui/material";

import MarketingMessageModalTable from "./marketingMessageModalTable/MarketingMessageModalTable";
import style from "./PreferencesTable.module.scss";
import { useAppSelector } from "@root/host/src/store/useStore";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import { Order } from "@/types/MyAccount.types";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

export const handleChange = (
  event: React.ChangeEvent<HTMLInputElement>,
  id: number,
  preferenceData: PreferenceType[],
  getCommunicationPreference: () => void,
  showSnackBar: (text: string, type: AlertColor) => void,
  patientId: string,
  cdcView: boolean,
  updatePreference: boolean
) => {
  const preference = preferenceData.find((preference) => preference?.Id === id);

  if (
    preference?.Type !== "Marketing Messages" ||
    (event.target.name === "email" && preference?.Email === null) ||
    (event.target.name === "sms" && preference?.Sms === null) ||
    (event.target.name === "call" && preference?.Call === null) ||
    cdcView ||
    !updatePreference
  ) {
    return;
  }

  let payload: UpdateMarketPayload = {
    PatientId: undefined,
    IsAllowedToGetEmail: undefined,
    IsAllowedToGetSmsNotifications: undefined,
    IsAllowedToCall: undefined,
  };

  if (event.target.name == "email") {
    payload = {
      PatientId: parseInt(patientId),
      IsAllowedToGetEmail: event.target.checked,
      IsAllowedToGetSmsNotifications: preference?.Sms,
      IsAllowedToCall: preference?.Call,
    };
  } else if (event.target.name == "sms") {
    payload = {
      PatientId: parseInt(patientId),
      IsAllowedToGetEmail: preference?.Email,
      IsAllowedToGetSmsNotifications: event.target.checked,
      IsAllowedToCall: preference?.Call,
    };
  } else if (event.target.name == "call") {
    payload = {
      PatientId: parseInt(patientId),
      IsAllowedToGetEmail: preference?.Email,
      IsAllowedToGetSmsNotifications: preference?.Sms,
      IsAllowedToCall: event.target.checked,
    };
  }

  updateMarketMessage(parseInt(patientId), payload)
    .then((response) => {
      if (response?.status === 200) {
        getCommunicationPreference();
      }
    })
    .catch((error) => {
      showSnackBar(
        error.response
          ? error?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    });
};

const PreferencesTable = (props: {
  patientId: string;
  updatePreference: boolean;
}) => {
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  const [preferenceData, setPreferenceData] = React.useState<PreferenceType[]>(
    []
  );
  const loading = useAxiosLoader();
  const [modalOpen, setModalOpen] = React.useState<{
    id: null | string;
  }>({ id: null });
  const [order, setOrder] = React.useState<Order>("desc");
  const [orderBy, setOrderBy] = React.useState<string>("Id");

  const { showSnackBar } = useSnackBar();

  const getCommunicationPreference = async () => {
    getPatientPreference(parseInt(props?.patientId))
      .then((response) => {
        setPreferenceData(response?.data?.Result);
      })
      .catch((error) => {
        setPreferenceData([]);
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    props?.patientId && getCommunicationPreference();
  }, [props?.patientId]);

  const handleViewIconClick = (
    e: React.MouseEvent<HTMLImageElement, MouseEvent>
  ) => {
    setModalOpen({ id: (e.target as HTMLImageElement).id });
  };

  const cursorPointer = { cursor: "pointer" };
  const cursorNotAllowed = { cursor: "not-allowed" };

  return (
    <div className={style.pageContainer}>
      <div className={style.headingWrapper}>
        <h2 className={"iris_table_heading"}>Communication Preferences</h2>
      </div>
      <div className={`iris_table ${style.tableWrapper}`}>
        <TableContainer sx={{ overflow: "auto" }}>
          <Table sx={{ minWidth: 500 }}>
            <TableHead>
              <TableRow>
                {PreferenceTableHeader.map((header, index) => (
                  <TableCell key={index} className="tableHeadContent">
                    <div className="textIconWrapper">
                      {header.isSort ? (
                        <TableSortLabel
                          active={orderBy === header.id}
                          direction={orderBy === header.id ? order! : "asc"}
                        >
                          <span className="tableHeadText">{header.name}</span>
                        </TableSortLabel>
                      ) : (
                        <span className="tableHeadText">{header.name}</span>
                      )}
                    </div>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {preferenceData?.map((row, index) => {
                return (
                  <TableRow key={index}>
                    <TableCell
                      className={`tableRowContent ${style.tableBodyData}`}
                    >
                      <p className={style.typeStyle}>{row.Type}</p>
                      <p>{row.TypeDetails}</p>
                    </TableCell>
                    <TableCell
                      className={`tableRowContent ${style.tableBodyData}`}
                    >
                      <Switch
                        className={`switchMuiRootStyle ${
                          row?.Type === "Marketing Messages" &&
                          row?.Email !== null &&
                          props.updatePreference &&
                          !isCDC
                            ? ""
                            : "disabled"
                        }`}
                        checked={row.Email}
                        onChange={(e) =>
                          handleChange(
                            e,
                            row?.Id,
                            preferenceData,
                            getCommunicationPreference,
                            showSnackBar,
                            props?.patientId,
                            isCDC,
                            props.updatePreference
                          )
                        }
                        name="email"
                        classes={{
                          track: "trackColor",
                          thumb: "thumbColor",
                        }}
                        style={
                          row?.Type === "Marketing Messages" &&
                          row?.Email !== null &&
                          props.updatePreference &&
                          !isCDC
                            ? cursorPointer
                            : cursorNotAllowed
                        }
                        data-testid={`preference-table-email-${row?.Id}`}
                      />
                      {row?.Type === "Marketing Messages" &&
                      row.Email !== null ? (
                        row.Email ? (
                          <span className={style.switchText}>Yes</span>
                        ) : (
                          <span className={style.switchText}>No</span>
                        )
                      ) : row.Email ? (
                        <span className={style.switchText}>Available</span>
                      ) : (
                        <span className={style.switchText}>Not Available</span>
                      )}
                    </TableCell>
                    <TableCell
                      className={`tableRowContent ${style.tableBodyData}`}
                    >
                      <Switch
                        className={`switchMuiRootStyle ${
                          row?.Type === "Marketing Messages" &&
                          row?.Sms !== null &&
                          props.updatePreference &&
                          !isCDC
                            ? ""
                            : "disabled"
                        }`}
                        checked={row.Sms}
                        onChange={(e) =>
                          handleChange(
                            e,
                            row?.Id,
                            preferenceData,
                            getCommunicationPreference,
                            showSnackBar,
                            props?.patientId,
                            isCDC,
                            props.updatePreference
                          )
                        }
                        name="sms"
                        classes={{
                          track: "trackColor",
                          thumb: "thumbColor",
                        }}
                        style={
                          row?.Type === "Marketing Messages" &&
                          row?.Sms !== null &&
                          props.updatePreference &&
                          !isCDC
                            ? cursorPointer
                            : cursorNotAllowed
                        }
                        data-testid={`preference-table-sms-${row?.Id}`}
                      />
                      {row?.Type === "Marketing Messages" &&
                      row?.Sms !== null ? (
                        row?.Sms ? (
                          <span className={style.switchText}>Yes</span>
                        ) : (
                          <span className={style.switchText}>No</span>
                        )
                      ) : row.Sms ? (
                        <span className={style.switchText}>Available</span>
                      ) : (
                        <span className={style.switchText}>Not Available</span>
                      )}
                    </TableCell>
                    <TableCell
                      className={`tableRowContent ${style.tableBodyData}`}
                    >
                      <Switch
                        className={`switchMuiRootStyle ${
                          row?.Type === "Marketing Messages" &&
                          row?.Call !== null &&
                          props.updatePreference &&
                          !isCDC
                            ? ""
                            : "disabled"
                        }`}
                        checked={row.Call}
                        onChange={(e) =>
                          handleChange(
                            e,
                            row?.Id,
                            preferenceData,
                            getCommunicationPreference,
                            showSnackBar,
                            props?.patientId,
                            isCDC,
                            props.updatePreference
                          )
                        }
                        name="call"
                        classes={{
                          track: "trackColor",
                          thumb: "thumbColor",
                        }}
                        style={
                          row?.Type === "Marketing Messages" &&
                          row?.Call !== null &&
                          props.updatePreference &&
                          !isCDC
                            ? cursorPointer
                            : cursorNotAllowed
                        }
                        data-testid={`preference-table-call-${row?.Id}`}
                      />
                      {row?.Type === "Marketing Messages" &&
                      row.Call !== null ? (
                        row.Call ? (
                          <span className={style.switchText}>Yes</span>
                        ) : (
                          <span className={style.switchText}>No</span>
                        )
                      ) : row.Call ? (
                        <span className={style.switchText}>Available</span>
                      ) : (
                        <span className={style.switchText}>Not Available</span>
                      )}
                    </TableCell>
                    <TableCell
                      className={`tableRowContent ${style.tableBodyData}`}
                    >
                      {dayjs(row.DateTime).format(DATE_TIME_FORMAT)}
                    </TableCell>
                    <TableCell
                      className={`tableRowContent ${style.tableBodyData}`}
                      style={
                        row?.IsModifiedByPatient
                          ? { textDecorationLine: "underline" }
                          : { textDecorationLine: "none" }
                      }
                    >
                      {row.Associate}
                    </TableCell>
                    <TableCell
                      className={`tableRowContent ${style.tableBodyData}`}
                    >
                      <div className="actionIconWrapper">
                        <Image
                          src={PrintIcon}
                          alt="print"
                          height={20}
                          width={21}
                          className={style.iconStyle}
                          onClick={handleViewIconClick}
                          id={row?.Id.toString()}
                        />
                      </div>
                      <PrimaryModal
                        modalOpen={modalOpen.id === row?.Id.toString()}
                        setModalOpenWIthId={setModalOpen}
                        modalInner={
                          <MarketingMessageModalTable
                            patientId={props?.patientId}
                            setModalOpen={setModalOpen}
                            id={row?.Id}
                            type={row?.Type}
                            title={`${row?.Type} History`}
                            subTitle={
                              row?.Type === "Marketing Messages"
                                ? "Promotional Offers, Product Launches, Highlights "
                                : "Reminders, Appointments, Orders"
                            }
                          />
                        }
                        cstmStyle={"marketMessageModal"}
                      />
                    </TableCell>
                  </TableRow>
                );
              })}
              {preferenceData?.length === 0 && loading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!loading && preferenceData?.length === 0 ? (
                <LoadingScreen screenType={NO_RECORD_FOUND} />
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
    </div>
  );
};

export default PreferencesTable;
