import { Box, Divider, Typography } from "@mui/material";
import * as React from "react";
import styles from "./SchedulerNotes.module.scss";
import { SchedulerNotesConstants } from "../../constants/schedulerNotes.constants";
import getUniqueId from "../../utils/commonUtils";
export interface IAppProps {
  notes: string[];
}

export default function App(props: IAppProps) {
  const { notes } = props;
  return (
    <Box className={styles.schedulerNotesWrapper}>
      <Typography className={styles.schedluerNotesHeading}>
        {SchedulerNotesConstants.heading}
      </Typography>
      <Divider
        component="p"
        variant="fullWidth"
        className={styles.notesDivider}
      />
      {notes?.map((note: string) => (
        <Typography className={styles.schedulerSmallNotes} key={getUniqueId()}>
          {note}
        </Typography>
      ))}
    </Box>
  );
}
