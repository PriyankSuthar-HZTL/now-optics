import * as React from "react";
import CircularProgress, {
  CircularProgressProps,
} from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import style from "./CircularProgressBar.module.scss";
import { Tooltip } from "@mui/material";

export function CircularProgressBar(
  props: CircularProgressProps & {
    label: string;
    title: string;
    className?: string;
    tooltip?: string;
  }
) {
  return (
    <Box
      sx={{ position: "relative", display: "inline-flex" }}
      className={style.circularBar}
    >
      <CircularProgress
        variant="determinate"
        {...props}
        className={props.className}
      />
      <Box
        sx={{
          top: 0,
          left: 0,
          bottom: 0,
          right: 0,
          position: "absolute",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
        }}
      >
        <Typography
          className={style.value}
          variant="caption"
          component="div"
          color="text.secondary"
          fontSize={30}
        >
          {props.label}
        </Typography>
        <Tooltip title={props.tooltip && props.tooltip}>
          <Typography className={style.title}>{props.title}</Typography>
        </Tooltip>
      </Box>
    </Box>
  );
}
