import { Buttontype, StoreDataDTO } from "../../types/appointments.types";
import {
  Box,
  Dialog,
  DialogContent,
  IconButton,
  Typography,
} from "@mui/material";
import { ChangeStoreRescheduleConstant } from "../../constants/changeStoreReschedule.constants";
import CustomButton from "../common/CustomButton/CustomButton";
import React, { useContext } from "react";
import closeIcon from "../../../../assets/Images/icons/crossIcon.svg";
import Image from "next/image";

import styles from "./ChangeStoreReschedulePrompt.module.scss";
import { SideBarContext } from "@/context/SideBarStateContext";
import { ChangeStoreAppReschedulerContext } from "@/context/ChangeStoreAppReschedulerContext";
import { APPOINTMENT_SELECT_STORE_ACTION } from "../../../../host/src/constants/common.constants";
import { SchedulerStoreSelectActionTypeDTO } from "../../../../host/src/types/SideBar.types";
import { useRouter } from "next/router";

export const ChangeStoreReschedulePrompt = () => {
  // read side bar context extract the openRescheudlePrompt value and secondaryStoreData
  const {
    openReschedulePrompt,
    secondaryStoreData,
    setSecondaryStoreData,
    setOpenCloseReschedulePrompt,
    actionType: actionTypeFromSideBar,
    setActionType: setActionTypeFromSideBar,
  } = useContext(SideBarContext);

  const {
    setOpenCloseRescheduleModal,
    setSelectedStoreData,
    reSetContext,
    setActionType,
  } = useContext(ChangeStoreAppReschedulerContext);

  const router = useRouter();

  const backClickHandler = () => {
    //reset the ChangeStoreAppReschedulerContext;
    reSetContext();
    // set secondaryStore data to null and actionType to Reschedule in SidebarContext;
    setSecondaryStoreData(null);
    setActionTypeFromSideBar(
      APPOINTMENT_SELECT_STORE_ACTION.RESCHEDULE as SchedulerStoreSelectActionTypeDTO
    );
    setOpenCloseReschedulePrompt(false);
    // Need to clear query path incase of
    if (actionTypeFromSideBar === APPOINTMENT_SELECT_STORE_ACTION.CREATE) {
      const { pathname, query } = router;
      delete router?.query?.actionType;
      delete router?.query?.storeIdToLoad;
      router?.replace({ pathname, query }, undefined, { shallow: true });
    }
  };

  const continueButtonHandler = () => {
    //se actionType to the ChangeStoreAppReschedulerContext, store data;
    setActionType(actionTypeFromSideBar);
    setSelectedStoreData(secondaryStoreData as StoreDataDTO);
    setOpenCloseRescheduleModal(true);
    //close the prompt modal
    setOpenCloseReschedulePrompt(false);
  };

  return (
    <Dialog open={openReschedulePrompt} className={styles.changeStorePrompt}>
      <DialogContent className={styles.content}>
        <Box className={styles.closeIconWrapper}>
          <IconButton aria-label="close-icon-button" onClick={backClickHandler}>
            <Image src={closeIcon} width={12} height={12} alt="close" />
          </IconButton>
        </Box>
        {actionTypeFromSideBar && actionTypeFromSideBar === "RESCHEDULE" ? (
          <Typography className={styles.title}>
            {ChangeStoreRescheduleConstant?.TITLE_RESCHEDULE?.replace(
              "{0}",
              secondaryStoreData?.StoreNumber as string
            ).replace('{1}', secondaryStoreData?.WebDescription || '')}
          </Typography>
        ) : (
          <Typography className={styles.title}>
            {ChangeStoreRescheduleConstant?.TITLE_CREATE_APPOINTMENT?.replace(
              "{0}",
              secondaryStoreData?.StoreNumber as string
            ).replace('{1}', secondaryStoreData?.WebDescription || '')}
          </Typography>
        )}

        <Box className={styles.dialogActionWrapper}>
          <CustomButton
            buttonLabel={ChangeStoreRescheduleConstant.BACK}
            buttonType={Buttontype.Secondary}
            clickHandler={backClickHandler}
          />
          <CustomButton
            buttonLabel={ChangeStoreRescheduleConstant.CONTINUE}
            buttonType={Buttontype.Primary}
            clickHandler={continueButtonHandler}
          />
        </Box>
      </DialogContent>
      {/* <DialogActions className={styles.dialogActionWrapper}>
        <CustomButton
          buttonLabel={ChangeStoreRescheduleConstant.BACK}
          buttonType={Buttontype.Secondary}
          clickHandler={backClickHandler}
        />
        <CustomButton
          buttonLabel={ChangeStoreRescheduleConstant.CONTINUE}
          buttonType={Buttontype.Primary}
          clickHandler={continueButtonHandler}
        />
      </DialogActions> */}
    </Dialog>
  );
};
