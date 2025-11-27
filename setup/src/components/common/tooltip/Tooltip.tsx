import React from "react";
import Tooltip from "@mui/material/Tooltip";
import IconButton from "@mui/material/IconButton";
import InfoIcon from "@mui/icons-material/Info";

const BasicTooltip = (props: {
  message: string;
  style: React.CSSProperties;
}) => {
  const { message, style } = props;
  return (
    <Tooltip title={message} sx={style} arrow>
      <IconButton>
        <InfoIcon />
      </IconButton>
    </Tooltip>
  );
};

export default BasicTooltip;
