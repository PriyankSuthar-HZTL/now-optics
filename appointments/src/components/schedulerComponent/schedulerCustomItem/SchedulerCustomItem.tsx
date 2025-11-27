import {
  SchedulerItem,
  SchedulerItemContent,
  SchedulerItemHandle,
  SchedulerItemMouseEvent,
  SchedulerItemProps,
} from "@progress/kendo-react-scheduler";
import React, { useContext, useEffect, useState } from "react";
import styles from "./SchedulerCustomItem.module.scss";
import ShedulerSlotOptions from "../schedulerSlotOptions/ShedulerSlotOptions";
import { SchedulerCustomItemConstants } from "../../../constants/schedulerCustomItem.constants";
import { Chip, Tooltip } from "@mui/material";
import Image from "next/image";

import contactLens from "../../../../../assets/Images/icons/contactLens.svg";
import dotGrey from "../../../../../assets/Images/icons/dotGrey.svg";
import dotRed from "../../../../../assets/Images/icons/dotRed.svg";
import dotGreen from "../../../../../assets/Images/icons/dotGreen.svg";
import crossIcon from "../../../../../assets/Images/icons/crossIcon(notAvailable).svg";

import completeIcon from "../../../../../assets/Images/icons/checkMarkFilled(complete).svg";
import inPrgressIcon from "../../../../../assets/Images/icons/inProgressLoader.svg";

import cancelledIcon from "../../../../../assets/Images/icons/stop(cancelled).svg";
import noShowIcon from "../../../../../assets/Images/icons/personCross(noShow).svg";
import personArrivedIcon from "../../../../../assets/Images/icons/personIn(arrived).svg";
import specialNeedsIcon from "../../../../../assets/Images/icons/star(specialNeeds).svg";
import eyeIcon from "../../../../../assets/Images/icons/eye(eyeExam).svg";
import eyeCrossIcon from "../../../../../assets/Images/icons/eyeCross(nonEyeExam).svg";
import confirmedIcon from "../../../../../assets/Images/icons/tickDoc(confirmed).svg";
import {
  SchedulerCustomContentPropsDTO,
  StoreDataDTO,
} from "../../../types/appointments.types";
import { ChangeStoreAppReschedulerContext } from "@/context/ChangeStoreAppReschedulerContext";
import { AddEditAppointmentContext } from "@/context/AddEditAppointmentContext";
import { SideBarContext } from "@/context/SideBarStateContext";

import { AppointmentStatusMasterLook } from "../../../constants/masterLookUpType.constants";
import { KeyIndicatorsConstants } from "../../../constants/keyIndicators.constants";
import { CutPasteAppointmentContext } from "@/context/CutPasteAppointmentContext";
import PasteCancelMenu from "../schedulerPasteCancelMenu/PasteCancelMenu";
import dayjs from "dayjs";
import { useAppSelector } from "../../../../../host/src/store/useStore";
import { GetPermissionConfig } from "../../../../../host/src/config/permissionConfig";
import { Permission } from "@/constants/appointments-permission.constants";

//get exam type icon
const examTypeIcon = (examType: string) => {
  switch (examType) {
    case SchedulerCustomItemConstants.EYE:
      return <Image src={eyeIcon} alt="eye" height={12} width={17} />;
    case SchedulerCustomItemConstants.NON_EYE:
      return (
        <Image src={eyeCrossIcon} alt="eye-cross" height={12} width={14.65} />
      );
    case SchedulerCustomItemConstants.CONTACT_LENS:
      return (
        <Image src={contactLens} alt="contact-lens" height={12} width={17} />
      );
    default:
      return <></>;
  }
};

//get timeslot icon
const timeSlotIcon = (availability: string) => {
  switch (availability) {
    case SchedulerCustomItemConstants.AVAILABLE:
      return <Image src={dotGreen} alt="available" height={12} width={12} />;
    case SchedulerCustomItemConstants.NOT_AVAILABLE:
      return (
        <Image src={crossIcon} alt="not-available" height={12} width={12} />
      );
    case SchedulerCustomItemConstants.PAST_TIME:
      return <Image src={dotGrey} alt="past-time" height={12} width={12} />;
    default:
      return <></>;
  }
};

//get status icon
const getAppointmentStatusIcon = (appointmentStatusName: string) => {
  switch (appointmentStatusName) {
    case KeyIndicatorsConstants.ARRIVED:
      return (
        <Image
          src={personArrivedIcon}
          alt="arrived"
          height={10.67}
          width={12}
        />
      );
    case KeyIndicatorsConstants.CONFIRMED:
    case "Booked":
      return (
        <Image src={confirmedIcon} alt="confirmed" height={13.61} width={12} />
      );
    case KeyIndicatorsConstants.COMPLETED:
      return (
        <Image src={completeIcon} alt="complete-icon" width={12} height={12} />
      );
    case KeyIndicatorsConstants.CANCELED:
      return (
        <Image
          src={cancelledIcon}
          alt="cancelled-icon"
          width={12}
          height={12}
        />
      );
    case KeyIndicatorsConstants.NO_SHOW:
      return <Image src={noShowIcon} alt="no-show" height={13.21} width={12} />;
    case KeyIndicatorsConstants.IN_PROGRESS:
      return (
        <Image src={inPrgressIcon} alt="in-progress" height={12} width={12} />
      );
    default:
      return <></>;
  }
};

//responsibe for appointment slot item view;
const SchedulerCustomContent = (props: SchedulerCustomContentPropsDTO) => {
  const {
    title,
    availability,
    hasSpecialNeeds,
    examType,
    appointmentStatus,
    appointmentStatusCategoryCode,
    isDummySlot,
    isReservation,
    isTimePassed,
    isNonEyeExamType,
    notes,
    patientId,
  } = props.dataItem;

  const [appointStatusCategoryValue, setAppointStatusCategoryValue] =
    useState<string>("");

  useEffect(() => {
    //Find the appintment status name;
    if (!!appointmentStatusCategoryCode) {
      const item = AppointmentStatusMasterLook?.find(
        (item) => item.Code === appointmentStatusCategoryCode
      );
      if (!!item) {
        setAppointStatusCategoryValue(item.Description);
      }
    }
  }, [appointmentStatusCategoryCode]);

  // for the dummy slots;
  let availabilityIconNameKey = "";
  if (availability === SchedulerCustomItemConstants.NOT_AVAILABLE) {
    availabilityIconNameKey = SchedulerCustomItemConstants.NOT_AVAILABLE;
  } else if (
    availability === SchedulerCustomItemConstants.AVAILABLE &&
    isTimePassed
  ) {
    availabilityIconNameKey = SchedulerCustomItemConstants.PAST_TIME;
  } else if (
    availability === SchedulerCustomItemConstants.AVAILABLE &&
    !isTimePassed
  ) {
    availabilityIconNameKey = SchedulerCustomItemConstants.AVAILABLE;
  }

  const toolTipTitle = (
    <div className={styles.toolTipTitlewrapper}>
      <span className={styles.toolTiptitle}>
        {patientId} - {appointmentStatus}
      </span>
      <br />
      {!!notes && <span className={styles.toolTiptitle}>Note : {notes}</span>}
    </div>
  );

  return (
    <div className={styles.schedulerItemContentWrpper}>
      {!isDummySlot && (
        <>
          <Tooltip describeChild title={toolTipTitle} arrow placement="bottom">
            <Chip
              className={styles.appointmentInfoChip}
              size="small"
              icon={
                !isDummySlot && !isReservation ? (
                  examTypeIcon(
                    isNonEyeExamType
                      ? KeyIndicatorsConstants.NON_EYE_EXAM
                      : (examType as string)
                  )
                ) : (
                  <></>
                )
              }
              label={title}
            />
          </Tooltip>
          {hasSpecialNeeds && (
            <div className={styles.specialNeedsWrapper}>
              <Image
                src={specialNeedsIcon}
                alt="special-needs"
                height={8.88}
                width={9.33}
              />
            </div>
          )}
        </>
      )}
      {isDummySlot ? (
        <div className={styles.schdulerItemAvailablityIconWrapper}>
          {timeSlotIcon(availabilityIconNameKey)}
        </div>
      ) : isReservation ? (
        <div className={styles.schdulerItemAvailablityIconWrapper}>
          <Image src={dotRed} alt="reserved" height={12} width={12} />
        </div>
      ) : (
        <div className={styles.schdulerItemStatusIconWrapper}>
          {getAppointmentStatusIcon(appointStatusCategoryValue)}
        </div>
      )}
    </div>
  );
};

export const SchedulerCustomItem = (props: SchedulerItemProps) => {
  const ref = React.useRef<SchedulerItemHandle>(null);
  const [openSlotMenuOptions, setOpenSlotMenuOptions] = useState(false);
  const [pasteCancelMenuOpen, setPasteCancelMenuOpen] =
    useState<boolean>(false);
  const {
    setSchedulerSlotData: setSlotInfoDataToAddEditContext,
    setSelectedStoreData,
    setOpenCloseAddEditModal,
  } = useContext(AddEditAppointmentContext);

  const { storeData } = useContext(SideBarContext);
  const { setSchedulerSlotData } = useContext(ChangeStoreAppReschedulerContext);
  const { isAppointmentSelected: isAppointmentCut, selectedAppointmentData } =
    useContext(CutPasteAppointmentContext);

  const { onFocus, onBlur, onClick, onDoubleClick, dataItem } = props;

  const [createPosAppointmentPermission, editPosAppintmentPermisison] =
    useAppSelector((state) =>
      GetPermissionConfig({
        ...state,
        permissionName: [
          Permission.CREATE_POS_APPOINTMENT,
          Permission.EDIT_POS_APPOINTMENT,
        ],
      })
    ) as boolean[];

  const handleClose = () => {
    setOpenSlotMenuOptions(false);
  };

  const handlePasteCancelMenuClose = () => {
    setPasteCancelMenuOpen(false);
  };

  const handleClick = (event: SchedulerItemMouseEvent) => {
    // Open the add/edit modal for appointements based on slot availability, addPastAppointmentUpto, editPastAppointmentUpto and currentTimeAsperServer.
    if (
      editPosAppintmentPermisison &&
      (!!dataItem?.isOnlySlotSelection || isAppointmentCut)
    ) {
      //start Logic for the cut/paste or only slot selections feature(in case of reschedule).
      if (
        dataItem?.availability === SchedulerCustomItemConstants.AVAILABLE &&
        dataItem.currentTimeAsPerServer &&
        dataItem.addPastAppointmentUpto &&
        !dayjs(dataItem.currentTimeAsPerServer).isAfter(
          dayjs(dataItem.addPastAppointmentUpto),
          "minute"
        )
      ) {
        if (dataItem?.isOnlySlotSelection) {
          //Only slot selction;
          setSchedulerSlotData(dataItem);
        } else if (isAppointmentCut && !!selectedAppointmentData) {
          //For cut paste feature, open the paste menu option.
          if (
            Number(selectedAppointmentData?.StoreExamRoomId) ===
            Number(dataItem?.examRoom)
          ) {
            //If exam room is same then can not paste on slots which are at the same time available.
            if (
              !dayjs(dataItem?.start).isSame(
                selectedAppointmentData?.AppointmentDateAndTime,
                "minute"
              )
            ) {
              setPasteCancelMenuOpen(true);
            }
          } else {
            // Exam room Id is not same then, time dose not matter;
            setPasteCancelMenuOpen(true);
          }
        }
      }
      // End Logic for the cut/paste or only slot selections feature.
    } else {
      if (
        createPosAppointmentPermission &&
        dataItem.availability === SchedulerCustomItemConstants.AVAILABLE &&
        dataItem.currentTimeAsPerServer &&
        dataItem.addPastAppointmentUpto &&
        !dayjs(dataItem.currentTimeAsPerServer).isAfter(
          dayjs(dataItem.addPastAppointmentUpto),
          "minute"
        ) &&
        !isAppointmentCut
      ) {
        // addPastAppointmentsUpto not exhausted, slot is AVAILABLE, and cut action is not performed, open the add appointment modal.
        if (!!storeData) {
          setSelectedStoreData(storeData as StoreDataDTO);
          setOpenCloseAddEditModal(true);
          setSlotInfoDataToAddEditContext(dataItem);
        }
      } else if (
        dataItem.availability === SchedulerCustomItemConstants.BOOKED &&
        dataItem.currentTimeAsPerServer &&
        dataItem.editPastAppointmentUpto
      ) {
        //If there is a appointment booked and allowed hours for editing appointment is not exhausted yet.
        setOpenSlotMenuOptions(true);
        if (onClick) {
          onClick(event);
        }
      }
    }
  };

  const handleDoubleClick = (event: SchedulerItemMouseEvent) => {
    // do nothing;
    return;
  };

  const schedulerItemClassName = () => {
    let className = "";
    if (props?.dataItem?.isDummySlot) {
      //if it is dummy slot;
      if (
        props?.dataItem?.availability === SchedulerCustomItemConstants.AVAILABLE
      ) {
        //Slot was marked available;
        if (props?.dataItem?.isOnlySlotSelection) {
          if (props?.dataItem?.isTimePassed) {
            className = styles.pastTime;
          } else {
            className = styles.slotSelectionAvailable;
          }
        } else {
          if (props?.dataItem?.isTimePassed) {
            className = styles.pastTime;
          } else {
            className = styles.available;
          }
        }
      } else if (
        props?.dataItem?.availability ===
        SchedulerCustomItemConstants.NOT_AVAILABLE
      ) {
        //Slot was marked not available;
        className = styles.notAvailable;
      }
    } else {
      //if it is not dummy slot;
      className = styles.occupied;
    }
    return className;
  };

  const schedulerItemCursorType = () => {
    let cursorType = "pointer";
    if (props?.dataItem?.isOnlySlotSelection || isAppointmentCut) {
      if (
        props?.dataItem?.availability !== SchedulerCustomItemConstants.AVAILABLE
      ) {
        cursorType = "not-allowed";
      } else if (
        props?.dataItem?.availability ===
          SchedulerCustomItemConstants.AVAILABLE &&
        dataItem.currentTimeAsPerServer &&
        dataItem.addPastAppointmentUpto &&
        dayjs(dataItem.currentTimeAsPerServer).isAfter(
          dayjs(dataItem.addPastAppointmentUpto),
          "minute"
        )
      ) {
        cursorType = "not-allowed";
      } else if (
        props?.dataItem?.availability ===
          SchedulerCustomItemConstants.AVAILABLE &&
        isAppointmentCut &&
        !!selectedAppointmentData &&
        Number(selectedAppointmentData?.StoreExamRoomId) ===
          Number(dataItem?.examRoom) &&
        dayjs(dataItem?.start).isSame(
          selectedAppointmentData?.AppointmentDateAndTime,
          "minute"
        )
      ) {
        cursorType = "not-allowed";
      }
    } else if (
      props?.dataItem?.availability ===
        SchedulerCustomItemConstants.AVAILABLE &&
      dayjs(dataItem.currentTimeAsPerServer).isAfter(
        dayjs(dataItem.addPastAppointmentUpto),
        "minute"
      ) &&
      !props?.dataItem?.isOnlySlotSelection &&
      !isAppointmentCut
    ) {
      cursorType = "not-allowed";
    } else if (
      props?.dataItem?.availability === SchedulerCustomItemConstants.BOOKED &&
      dayjs(dataItem.currentTimeAsPerServer).isAfter(
        dayjs(dataItem.editPastAppointmentUpto),
        "minute"
      )
    ) {
      cursorType = "pointer";
    }
    return cursorType;
  };

  return (
    <>
      <SchedulerItem
        className={schedulerItemClassName()}
        {...props}
        style={{
          ...props.style,
          cursor: schedulerItemCursorType(),
          backgroundColor: !!props?.dataItem?.backgroundColor
            ? props?.dataItem?.backgroundColor
            : "",
          border:
            props?.dataItem?.id === selectedAppointmentData?.Id
              ? "1 px solid black"
              : props.dataItem.laneId === "Onsite"
              ? "1px solid #afb0b3"
              : "",

          opacity:
            props?.dataItem?.id === selectedAppointmentData?.Id ? ".25" : "",
        }}
        ref={ref}
        onClick={handleClick}
        onDoubleClick={handleDoubleClick}
      >
        <SchedulerItemContent className={styles.schedulerItemContent}>
          <SchedulerCustomContent dataItem={props.dataItem} />
        </SchedulerItemContent>
      </SchedulerItem>
      {openSlotMenuOptions && (
        <ShedulerSlotOptions
          isItPastTimeAppt={dayjs(dataItem.currentTimeAsPerServer).isAfter(
            dayjs(dataItem.editPastAppointmentUpto),
            "minute"
          )}
          open={openSlotMenuOptions}
          dataItem={props.dataItem}
          onClose={handleClose}
          anchorEle={ref?.current ? ref.current?.element : null}
        />
      )}
      {pasteCancelMenuOpen && (
        <PasteCancelMenu
          open={pasteCancelMenuOpen}
          dataItem={props.dataItem}
          onClose={handlePasteCancelMenuClose}
          anchorEle={ref?.current ? ref.current?.element : null}
        />
      )}
    </>
  );
};
