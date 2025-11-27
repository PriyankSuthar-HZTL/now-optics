import {
  Box,
  IconButton,
  InputAdornment,
  TextField,
} from "@mui/material";
import React, { useEffect } from "react";
import styles from "./DoctorSchedulerTools.module.scss";
import { DoctorSchedulerToolsConstants } from "../../constants/doctorSchedulerTools.constants";
import { useForm, SubmitHandler, Controller } from "react-hook-form";

import serachIcon from "../../../../assets/Images/icons/searchIcon.svg";
import Image from "next/image";
import {
  Buttontype,
  DoctorSchedulerSearchFormDTO,
  DoctorSchedulerToolsPropsDTO,
} from "../../types/appointments.types";
import AddShift from "../doctorSchedulerAddShift/DoctorSchedulerAddShift";
import CustomButton from "../common/CustomButton/CustomButton";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { Permission } from "@/constants/doctorScheduler-permission.constants";
import { useAppSelector } from "@root/host/src/store/useStore";

const DoctorSchedulerTools = (props: DoctorSchedulerToolsPropsDTO) => {
  const {
    setSearchKey,
    addShiftModalOpen,
    setAddShiftModalOpen,
    reFetchData,
    showAddShift,
    startDate,
    noOfFutureDaysAllowed,
    maximumAllowedBreakHourInMin,
    isViewModeOnly,
    isUsedForVOTable,
  } = props;

  const [canAddShift] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [Permission.ADD_CLINICAL_SCHEDULE],
    })
  ) as boolean[];
  const { control, watch, handleSubmit } =
    useForm<DoctorSchedulerSearchFormDTO>({
      defaultValues: {
        searchByName: "",
      },
    });
  let searchKey = watch("searchByName");

  useEffect(() => {
    setSearchKey(searchKey);
  }, [searchKey, setSearchKey]);

  const onSubmit: SubmitHandler<DoctorSchedulerSearchFormDTO> = (e) => {};

  return (
    <Box className={styles.doctorSchedulerToolsWrapper}>
      <Box className={styles.serachWrapper}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Controller
            control={control}
            name="searchByName"
            rules={{ required: true }}
            render={({
              field: { onChange, name, value },
              fieldState: { invalid, isDirty },
              formState: { errors },
            }) => (
              <>
                <TextField
                  value={value}
                  onChange={(value) => {
                    onChange(value);
                  }}
                  className={styles.searchInput}
                  placeholder={DoctorSchedulerToolsConstants.PLACEHOLDER.SEARCH}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton aria-label="search-icon-button">
                          <Image
                            src={serachIcon}
                            width={14}
                            height={15}
                            alt="search-icon"
                          />
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              </>
            )}
          />
        </form>
      </Box>
      {!isViewModeOnly && showAddShift && canAddShift && (
        <Box className={styles.addShiftWrapper}>
          <CustomButton
            buttonLabel={DoctorSchedulerToolsConstants.ADD_SHIFT}
            buttonType={Buttontype.Primary}
            clickHandler={() => setAddShiftModalOpen(true)}
            customClass={`rightAlignedActionBtn ${styles.addShiftButton}`}
          />
        </Box>
      )}
      {addShiftModalOpen && (
        <AddShift
          addShiftOpen={addShiftModalOpen}
          setAddShift={setAddShiftModalOpen}
          reFetchData={reFetchData}
          startDate={startDate}
          noOfFutureDaysAllowed={noOfFutureDaysAllowed}
          maximumAllowedBreakHourInMin={maximumAllowedBreakHourInMin}
          isUsedForVOSchedule={isUsedForVOTable}
        />
      )}
    </Box>
  );
};

export default DoctorSchedulerTools;
