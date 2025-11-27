import SingleSelect from "@/components/multiselect/SingleSelect";
import { PendingShippedConstants } from "@/constants/jobTracking.constants";
import { Box, Button, InputLabel, Typography } from "@mui/material";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import styles from "./ApplyFilter.module.scss";
import { SelectOption } from "@/types/jobTracking.types";

const ApplyFilter = () => {
  const [jobTypeOptions, setJobTypeOptions] = useState<SelectOption[] | null>(
    []
  );
  const [jobTypeText, setJobTypeText] = useState<string>("");
  const [jobTypeSelectData, setJobTypeSelectData] =
    useState<SelectOption | null>();
  const [getloading, setLoading] = useState<boolean>(false);

  const {
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      jobType: "",
    },
  });

  const onSubmit = (formData: any) => {
  };

  const handleChangeSingleselectDropDown = (
    newValue: SelectOption,
    keyName: string
  ) => {};

  return (
    <Box
      className={styles.filterWrapper}
      component="form"
      onSubmit={handleSubmit(onSubmit)}
    >
      <Typography className={styles.filterHeading}>Apply Filter</Typography>
      <Box className={styles.formGroup}>
        <Controller
          name="jobType"
          control={control}
          rules={{
            required: PendingShippedConstants.ERROR.JOB_TYPE,
          }}
          render={({ field, fieldState }) => (
            <Box sx={{ width: "370px" }}>
              <SingleSelect
                data-testid="job-type-test-id"
                label={
                  <InputLabel
                    className={styles.inputLabel}
                    htmlFor="pendingShipped"
                  >
                    Job Type *
                  </InputLabel>
                }
                changeHandler={handleChangeSingleselectDropDown}
                list={
                  jobTypeOptions && jobTypeOptions.length > 0
                    ? jobTypeOptions
                    : []
                }
                keyName={"JobType"}
                value={jobTypeSelectData as SelectOption}
                onChange={setJobTypeText}
                loading={getloading}
                placeHolderText={PendingShippedConstants.PLACEHOLDER.JOB_TYPE}
                err={{
                  error: !!fieldState?.error,
                  errorMessage: PendingShippedConstants.ERROR.JOB_TYPE,
                }}
              />
            </Box>
          )}
        />
        <Box className={styles.headerRight}>
          <Button
            type="submit"
            fullWidth
            variant="contained"
            className={styles.searchBtn}
          >
            Search
          </Button>
          <Button
            type="reset"
            fullWidth
            variant="contained"
            className={styles.resetBtn}
            onClick={() => {
              reset();
            }}
          >
            Reset
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default ApplyFilter;
