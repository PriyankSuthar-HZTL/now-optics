import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Typography from "@mui/material/Typography";
import {
  ChangeStatusChecBoxEleDTO,
  ShedulerSlotOptionsPropsDTO,
  StoreDataDTO,
} from "../../../types/appointments.types";
import {
  AlertColor,
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormGroup,
  Menu,
  MenuItem,
} from "@mui/material";
import { ShedulerSlotOptionsConstant } from "../../../constants/shedulerSlotOptions.constants";
import styles from "./ShedulerSlotOptions.module.scss";
import rightArrow from "../../../../../assets/Images/icons/sub-menu(forward arrow).svg";

import Image from "next/image";
import { SideBarContext } from "../../../context/SideBarStateContext";
import { updateAppointmentStatus } from "../../../service/appointments.service";

import { useSnackBar } from "../../../context/SnackbarContext";
import {
  APPOINTMENT_SELECT_STORE_ACTION,
  SNACKBAR_COLOR_TYPE,
} from "../../../../../host/src/constants/common.constants";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import AppointmentHistory from "../../../components/appointmentHistory/AppointmentHistory";
import { AddEditAppointmentContext } from "@/context/AddEditAppointmentContext";
import { ChangeStoreAppReschedulerContext } from "@/context/ChangeStoreAppReschedulerContext";
import { CutPasteAppointmentContext } from "@/context/CutPasteAppointmentContext";
import Link from "next/link";
import { AppointmentsSetupDataContext } from "@/context/AppointmentsSetupDataContext";
import { useAppSelector } from "../../../../../host/src/store/useStore";
import { GetPermissionConfig } from "../../../../../host/src/config/permissionConfig";
import { Permission } from "@/constants/appointments-permission.constants";
import { SchedulerStoreSelectActionTypeDTO } from "@root/host/src/types/SideBar.types";

const ShedulerOptionsMenu = (props: ShedulerSlotOptionsPropsDTO) => {
  // props,states and ref's;
  const { onClose, open, anchorEle, dataItem, isItPastTimeAppt } = props;
  const [changeStatusShow, setchangeStatusShow] = useState<boolean>(false);
  const [statusValue, setStatusValue] = React.useState<string>("");
  const [statusCheckBoxList, setStatusCheckBoxList] = useState<
    ChangeStatusChecBoxEleDTO[]
  >([]);
  const [openAppointmetHistoryModal, setOpenAppointmetHistoryModal] =
    useState<boolean>(false);
  const [achorForchangStatus, setAchorForchangStatus] =
    React.useState<null | HTMLElement>(null);
  const changeStatusRef = useRef<HTMLDivElement>(null);

  // contexts
  const {
    setSchedulerSlotData: setSlotInfoDataToAddEditContext,
    setAppointmentId,
    setIsEdit,
    setIsReschedule,
    setOpenCloseAddEditModal,
    setSelectedStoreData,
    setIsChanged,
  } = useContext(AddEditAppointmentContext);

  const { setSidBarOpen, setChangeStoreOpen, storeData } =
    useContext(SideBarContext);

  const {
    setAppointmentId: rescheduleSetAppointmentId,
    setOpenCloseRescheduleModal,
    setSelectedStoreData: resSetSelectedStoreData,
    setActionType,
  } = useContext(ChangeStoreAppReschedulerContext);

  const { setAppointementId: setAppointementIdForCut } = useContext(
    CutPasteAppointmentContext
  );
  const { appointmentStatusList, getAppointmentStatuses } = useContext(
    AppointmentsSetupDataContext
  );
  // hooks
  const { showSnackBar } = useSnackBar();

  //Get apppointments status list or map the list;
  useEffect(() => {
    if (open && !appointmentStatusList) {
      getAppointmentStatuses();
    } else if (!!appointmentStatusList) {
      const checkBoxData = appointmentStatusList?.map((item) => {
        return {
          name: item.Description,
          id: item?.Id,
          isChecked: dataItem?.appointmentStatusId === item?.Id,
        };
      });
      setStatusCheckBoxList(checkBoxData);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open && appointmentStatusList]);

  const handleClose = () => {
    onClose();
  };

  const handleStatusChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event?.target && event.target?.name) return;

    const checkBoxListData = statusCheckBoxList;
    let updatedStatusBoxList = checkBoxListData?.map(
      (item: ChangeStatusChecBoxEleDTO) => {
        if (item.name === event.target.name) {
          return {
            ...item,
            isChecked: event.target.checked,
          };
        } else {
          return {
            ...item,
            isChecked: false,
          };
        }
      }
    );
    setStatusCheckBoxList(updatedStatusBoxList);
    //If checked is true, just go ahead and mark the field as checked set the statusValue.
    if (event.target?.checked) {
      setStatusValue(event.target.value);
    } else {
      //If checked is false, set status value to current status value as per api data.
      setStatusValue(String(dataItem?.appointmentStatusId));
    }
  };

  const handleStatusChangeUpdate = async () => {
    // Call update status API ,setIsChanged to true and close the menu modal.
    if (!dataItem?.id && !statusValue) return;

    try {
      const response = await updateAppointmentStatus(
        Number(dataItem.id),
        Number(statusValue)
      );
      showSnackBar(
        response.data.SuccessMessage,
        SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
      );
      setIsChanged(true);
      handleChooseStatusClose();
    } catch (error: any) {
      showSnackBar(
        error?.response?.data?.Error?.Message ||
          ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  const handleChooseStatusOpen = useCallback(
    (event: React.MouseEvent<HTMLElement>) => {
      if (isItPastTimeAppt && !changeStatusRef?.current) return;

      if (changeStatusRef.current?.querySelector("ul")?.parentElement) {
        setAchorForchangStatus(
          changeStatusRef.current?.querySelector("ul")
            ?.parentElement as HTMLElement
        );
        setStatusValue(String(dataItem?.appointmentStatusId));
        setchangeStatusShow(true);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [dataItem?.appointmentStatusId, isItPastTimeAppt]
  );

  const handleChooseStatusClose = () => {
    setStatusValue("");
    setAchorForchangStatus(null);
    setchangeStatusShow(false);
    onClose();
  };

  const handleChangeStore = () => {
    if (!isItPastTimeAppt) {
      // Set the appointment Id to the rescheduleAppointment context.
      rescheduleSetAppointmentId(dataItem?.id as number);
      // opening the change store sidebar.
      setChangeStoreOpen(true);
      setSidBarOpen(true);
      onClose();
    }
  };

  const openAppointmentHistoryMenuModal = () => {
    setOpenAppointmetHistoryModal(true);
  };

  const closeAppointmentHistoryMenuModal = () => {
    setOpenAppointmetHistoryModal(false);
  };

  const handleEditMenuClick = () => {
    // this is for edit appointment ;
    if (!isItPastTimeAppt) {
      setSelectedStoreData(storeData as StoreDataDTO);
      setSlotInfoDataToAddEditContext(dataItem);
      setAppointmentId(dataItem?.id as number);
      setIsEdit(true);
      setOpenCloseAddEditModal(true);
      onClose();
    }
  };

  const handleRescheduleClick = () => {
    // this is for rescheduling appointment;
    if (!isItPastTimeAppt) {
      setActionType(
        APPOINTMENT_SELECT_STORE_ACTION.RESCHEDULE as SchedulerStoreSelectActionTypeDTO
      );
      rescheduleSetAppointmentId(dataItem?.id as number);
      resSetSelectedStoreData(storeData as StoreDataDTO);
      setOpenCloseRescheduleModal(true);
      onClose();
    }
  };

  const handleCutAppointmentClick = () => {
    if (dataItem?.id && !isItPastTimeAppt) {
      setAppointementIdForCut(dataItem?.id as number);
      onClose();
    }
  };

  useEffect(() => {
    if (!open && changeStatusShow) {
      setchangeStatusShow(false);
      setAchorForchangStatus(null);
      setStatusValue("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const [
    createPosAppointmentPermission,
    editPosAppintmentPermisison,
    changeAppintmentStatusPermisison,
    getAppintmentHistoryPermisison,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [
        Permission.CREATE_POS_APPOINTMENT,
        Permission.EDIT_POS_APPOINTMENT,
        Permission.CHANGE_APPOINTMENT_STATUS,
        Permission.GET_APPOINTMENT_HISTORY,
      ],
    })
  ) as boolean[];

  return (
    <>
      <Menu
        className={styles.schedulerOptionsMenu}
        id="scheduler-slot-options"
        aria-labelledby="scheduler-slot-options-button"
        anchorEl={anchorEle}
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
        ref={changeStatusRef}
      >
        <Link target="_blank" href={`/patient/${dataItem?.patientId}`}>
          <MenuItem className={styles.menuItem}>
            {ShedulerSlotOptionsConstant.PATIENT_DETAILS}
          </MenuItem>
        </Link>
        {editPosAppintmentPermisison ? (
          <MenuItem
            className={styles.menuItem}
            onClick={handleEditMenuClick}
            disabled={!isItPastTimeAppt ? false : true}
          >
            {ShedulerSlotOptionsConstant.EDIT}
          </MenuItem>
        ) : (
          <></>
        )}

        {editPosAppintmentPermisison ? (
          <MenuItem
            className={`${styles.menuItem}`}
            onClick={handleCutAppointmentClick}
            disabled={!isItPastTimeAppt ? false : true}
          >
            {ShedulerSlotOptionsConstant.CUT}
          </MenuItem>
        ) : (
          <></>
        )}
        {editPosAppintmentPermisison ? (
          <MenuItem
            className={styles.menuItem}
            onClick={handleRescheduleClick}
            disabled={!isItPastTimeAppt ? false : true}
          >
            {ShedulerSlotOptionsConstant.RESHUDULE}
          </MenuItem>
        ) : (
          <></>
        )}
        {changeAppintmentStatusPermisison ? (
          <MenuItem
            className={styles.changeStatusMenuItem}
            onClick={handleChooseStatusOpen}
            disabled={!isItPastTimeAppt ? false : true}
          >
            {ShedulerSlotOptionsConstant.CHANGE_STATUS}
            <Image
              src={rightArrow}
              width={7.62}
              height={11.85}
              alt="right arrow"
            />
          </MenuItem>
        ) : (
          <></>
        )}
        {editPosAppintmentPermisison ? (
          <MenuItem
            className={styles.menuItem}
            onClick={handleChangeStore}
            disabled={!isItPastTimeAppt ? false : true}
          >
            {ShedulerSlotOptionsConstant.CHANGE_STORE}
          </MenuItem>
        ) : (
          <></>
        )}
        {getAppintmentHistoryPermisison ? (
          <MenuItem
            className={styles.menuItem}
            onClick={openAppointmentHistoryMenuModal}
          >
            {ShedulerSlotOptionsConstant.VIEW_APPOINTMENT_HISTORY}
          </MenuItem>
        ) : (
          <></>
        )}
      </Menu>
      {openAppointmetHistoryModal && dataItem?.id && (
        <AppointmentHistory
          open={openAppointmetHistoryModal}
          id={Number(dataItem?.id)}
          handleClose={closeAppointmentHistoryMenuModal}
        />
      )}

      {changeStatusShow && (
        <Menu
          className={styles.changeStatusMenu}
          id="change-status-options"
          aria-labelledby="change-status-options-button"
          anchorEl={achorForchangStatus}
          open={changeStatusShow}
          onClose={handleChooseStatusClose}
          anchorOrigin={{
            vertical: "top",
            horizontal: "right",
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "left",
          }}
        >
          <Box>
            <Typography component={"h3"} className={styles.changeStatusHeading}>
              {ShedulerSlotOptionsConstant.CHANGE_STATUS}
            </Typography>
            <FormControl className={styles.changeStatusFormControl} fullWidth>
              <FormGroup>
                {statusCheckBoxList?.map(
                  (statusItem: ChangeStatusChecBoxEleDTO) => (
                    <FormControlLabel
                      className={styles.radioButtonFormControl}
                      key={statusItem.id}
                      control={
                        <Checkbox
                          checked={statusItem.isChecked}
                          onChange={handleStatusChange}
                          name={statusItem.name}
                          className={styles.radioInput}
                          value={statusItem.id}
                        />
                      }
                      label={statusItem.name}
                    />
                  )
                )}
              </FormGroup>
              <Box className={styles.changeStatusButtonWrapper}>
                <Button onClick={handleStatusChangeUpdate}>
                  {ShedulerSlotOptionsConstant.UPDATE}
                </Button>
                <Button onClick={handleChooseStatusClose}>
                  {ShedulerSlotOptionsConstant.CANCEL}
                </Button>
              </Box>
            </FormControl>
          </Box>
        </Menu>
      )}
    </>
  );
};

export default ShedulerOptionsMenu;
