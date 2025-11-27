import React from "react";
import styles from "./BookEyeExamSkeleton.module.scss";
import { Grid, Skeleton } from "@mui/material";
import EyeExamHeaderSkeleton from "./EyeExamHeaderSkeleton";
import RightSideBEESkeleton from "./RightSideOfBeeSkeleton";
import { LeftSideBEESkeletonLoader } from "./LeftSideOfBeeSkeleton";

const BookEyeExamSkeleton = () => {
  return (
    <div className={styles.bookEyeExamSkeleton}>
      <div className={styles.container}>
        <EyeExamHeaderSkeleton />
        <Grid container spacing={2} mt={4}>
          <Grid item xs={12} md={8} sm={12}>
            <LeftSideBEESkeletonLoader />
          </Grid>
          <Grid item xs={12} md={4} sm={12}>
            <RightSideBEESkeleton />
          </Grid>
        </Grid>
      </div>
    </div>
  );
};

export default BookEyeExamSkeleton;
