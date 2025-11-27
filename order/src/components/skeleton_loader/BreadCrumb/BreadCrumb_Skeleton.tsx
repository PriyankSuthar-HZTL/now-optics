import React from "react";
import { Box, Skeleton } from "@mui/material";
import styles from "./BreadCrumb_Skeleton.module.scss";

const BreadCrumb_Skeleton = () => {
  return (
    <Box className={styles.BreadcrumbWrapper}>
      <Box>
        <Box className={styles.Breadcrumb}>
          <Skeleton variant="text" width={300} height={24} />
        </Box>
      </Box>
    </Box>
  );
};

export default BreadCrumb_Skeleton;
