import React from "react";
import Dropdown from "../common/dropdown/Dropdown";
import {
  HOURS_IN_DAY,
  MINUTES_IN_HOUR,
} from "@/constants/addOrderForm.constants";
import { DaycuttoffProps } from "@/types/patientCommunication.types";
import { Grid, SelectChangeEvent } from "@mui/material";

function Daycuttoff(props: DaycuttoffProps) {
  const { handleChangeTime, value } = props;
  return (
    <Grid container data-testid="cutoff-container">
      <Grid item sx={{ mr: 1 }}>
        <Dropdown
          list={HOURS_IN_DAY}
          showLabel={true}
          handleChange={(e: SelectChangeEvent<string>) => {
            handleChangeTime(e, "hours");
          }}
          label={"Hours"}
          value={value.hours}
          width="110px"
          firstItem="Hours"
          error=""
        />
      </Grid>
      <Grid item>
        <Dropdown
          list={MINUTES_IN_HOUR}
          showLabel={true}
          handleChange={(e: SelectChangeEvent<string>) => {
            handleChangeTime(e, "mins");
          }}
          label={"Minutes"}
          value={value.mins}
          width="110px"
          firstItem="Minutes"
          error=""
        />
      </Grid>
    </Grid>
  );
}

export default Daycuttoff;
