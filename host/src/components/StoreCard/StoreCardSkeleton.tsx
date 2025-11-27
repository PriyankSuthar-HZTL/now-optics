import { Grid, Skeleton, Box } from "@mui/material";
import styles from "./StoreCard.module.scss";

export default function StoreCardSkeleton() {
  return (
    <Grid className={styles.card}>
      {/* Store name + distance */}
      <Grid
        container
        justifyContent="space-between"
        alignItems="baseline"
        marginY={2}
      >
        <Skeleton variant="text" width="60%" height={28} />
        <Skeleton variant="text" width="50px" height={20} />
      </Grid>

      {/* Location */}
      <Grid container alignItems="center" gap={1} marginBottom={1}>
        <Skeleton variant="circular" width={24} height={24} />
        <Skeleton variant="text" width="80%" height={20} />
      </Grid>

      {/* Store hours row */}
      <Grid container alignItems="center" gap={1} marginY={1}>
        <Skeleton variant="rectangular" width={24} height={20} />
        <Skeleton variant="text" width="50%" height={20} />
      </Grid>

      {/* Buttons */}
      <Grid container flexWrap="nowrap" marginY={2} gap={4}>
        <Skeleton variant="rounded" width="40%" height={20} />
        <Skeleton variant="rounded" width="40%" height={20} />
      </Grid>

      {/* Primary buttons (phone + book) */}
      <Grid
        container
        flexDirection={{ xs: "column", sm: "row" }}
        alignItems="center"
        flexWrap="nowrap"
        gap={2}
      >
        <Skeleton variant="rounded" width="100%" height={36} />
        <Skeleton variant="rounded" width="100%" height={36} />
      </Grid>

      {/* Tags */}
      <Grid
        container
        justifyContent="start"
        marginTop={2}
        display={{ xs: "block", sm: "none" }}
      >
        <Box display="flex" gap={1}>
          <Skeleton variant="text" width={"45%"} height={20} />
          <Skeleton variant="text" width={"45%"} height={20} />
        </Box>
      </Grid>
      <Grid
        container
        justifyContent="start"
        marginTop={2}
        display={{ xs: "none", sm: "block" }}
      >
        <Box display="flex" gap={1}>
          <Skeleton variant="text" width={"30%"} height={20} />
          <Skeleton variant="text" width={"30%"} height={20} />
          <Skeleton variant="text" width={"30%"} height={20} />
        </Box>
      </Grid>
    </Grid>
  );
}
