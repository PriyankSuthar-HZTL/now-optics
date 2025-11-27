import { Box, ListItem, ListItemText } from "@mui/material";
import React, { useEffect, useState } from "react";
import style from "./EyeExamFooter.module.scss";
import {
  getTenantDetails,
  isEnableForTenant,
} from "@root/host/src/utils/tenant.utils";

const EyeExamFooter = () => {
  const [brandName, setBrandName] = useState("");
  const isEnabledForTenant = isEnableForTenant();

  useEffect(() => {
    setBrandName(getTenantDetails().name);
  }, []);

  return (
    <Box className={style.eyeExamFooter}>
      <ListItem>
        <ListItemText>
          * If you need to book more than one exam you’ll be prompted to do so
          at the end.
        </ListItemText>
      </ListItem>
      {/** Note: Added common hardcoded condition for PEG UI. later we will handle from api. */}
      {isEnabledForTenant && (
        <ListItem>
          <ListItemText>
            * Eye exams are provided by independent doctors of optometry or
            ophthalmology. {brandName}® does not perform <br /> eye exams.
          </ListItemText>
        </ListItem>
      )}
    </Box>
  );
};

export default EyeExamFooter;
