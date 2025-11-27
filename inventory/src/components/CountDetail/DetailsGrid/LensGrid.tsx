import { Box, Grid } from "@mui/material";
import React, { FC } from "react";
import dayjs from "dayjs";

import style from "./DetailsGrid.module.scss";
import { StoreDetailDTO } from "@/types/countDetail.types";
import { DATE_TIME_FORMAT } from "@root/host/src/constants/common.constants";

interface LensGridProps {
  cycleCountStoreDetails: StoreDetailDTO;
}

const LensGrid: FC<LensGridProps> = ({ cycleCountStoreDetails }) => {
  return (
    <Grid container spacing={2} className={style.wrapper}>
      <Grid item xs={12} sm={3}>
        <Box className={style.itemWrapper}>
          <Box className={style.itemTitle}>Store</Box>
          <Box className={style.itemValue}>
            {cycleCountStoreDetails.StoreNumber} {cycleCountStoreDetails.StoreName}
          </Box>
        </Box>
      </Grid>
      <Grid item xs={12} sm={3}>
        <Box className={style.itemWrapper}>
          <Box className={style.itemTitle}>Requested Start Date</Box>
          {cycleCountStoreDetails.RequestedStartDate && (
            <Box className={style.itemValue}>
              {dayjs(new Date(cycleCountStoreDetails.RequestedStartDate)).format(DATE_TIME_FORMAT)}
            </Box>
          )}
        </Box>
      </Grid>
      <Grid item xs={12} sm={3}>
        <Box className={style.itemWrapper}>
          <Box className={style.itemTitle}>Product Count Before</Box>
          <Box className={style.itemValue}>{cycleCountStoreDetails.ProductCountBefore}</Box>
        </Box>
      </Grid>
      <Grid item xs={12} sm={3}>
        <Box className={style.itemWrapper}>
          <Box className={style.itemTitle}>Product Name</Box>
          <Box className={style.itemValue}>{cycleCountStoreDetails.ProductName?.join(", ")}</Box>
        </Box>
      </Grid>
      <Grid item xs={12} sm={3}>
        <Box className={style.itemWrapper}>
          <Box className={style.itemTitle}>Product Type</Box>
          <Box className={style.itemValue}>{cycleCountStoreDetails.Type}</Box>
        </Box>
      </Grid>
      <Grid item xs={12} sm={3}>
        <Box className={style.itemWrapper}>
          <Box className={style.itemTitle}>Requested End Date</Box>
          {cycleCountStoreDetails.RequestedEndDate && (
            <Box className={style.itemValue}>
              {dayjs(new Date(cycleCountStoreDetails.RequestedEndDate)).format(DATE_TIME_FORMAT)}
            </Box>
          )}
        </Box>
      </Grid>
      <Grid item xs={12} sm={3}>
        <Box className={style.itemWrapper}>
          <Box className={style.itemTitle}>Product Count After</Box>
          <Box className={style.itemValue}>{cycleCountStoreDetails.ProductCountAfter}</Box>
        </Box>
      </Grid>
      <Grid item xs={12} sm={3}>
        <Box className={style.itemWrapper}></Box>
      </Grid>
      <Grid item xs={12} sm={3}>
        <Box className={style.itemWrapper}>
          <Box className={style.itemTitle}>Is Partial</Box>
          <Box className={style.itemValue}>{cycleCountStoreDetails.IsPartial ? "Yes" : "No"}</Box>
        </Box>
      </Grid>
      <Grid item xs={12} sm={3}>
        <Box className={style.itemWrapper}>
          <Box className={style.itemTitle}>Actual Start Date</Box>
          {cycleCountStoreDetails.ActualStartDate && (
            <Box className={style.itemValue}>
              {dayjs(new Date(cycleCountStoreDetails.ActualStartDate)).format(DATE_TIME_FORMAT)}
            </Box>
          )}
        </Box>
      </Grid>
      <Grid item xs={12} sm={3}>
        <Box className={style.itemWrapper}>
          <Box className={style.itemTitle}>Unit Count Before</Box>
          <Box className={style.itemValue}>{cycleCountStoreDetails.UnitsCountBefore}</Box>
        </Box>
      </Grid>
      <Grid item xs={12} sm={3}>
        <Box className={style.itemWrapper}></Box>
      </Grid>
      <Grid item xs={12} sm={3}>
        <Box className={style.itemWrapper}>
          <Box className={style.itemTitle}>Status</Box>
          <Box className={style.itemValue}>{cycleCountStoreDetails.Status}</Box>
        </Box>
      </Grid>
      <Grid item xs={12} sm={3}>
        <Box className={style.itemWrapper}>
          <Box className={style.itemTitle}>Actual End Date</Box>
          {cycleCountStoreDetails.ActualEndDate && (
            <Box className={style.itemValue}>
              {dayjs(new Date(cycleCountStoreDetails.ActualEndDate)).format(DATE_TIME_FORMAT)}
            </Box>
          )}
        </Box>
      </Grid>
      <Grid item xs={12} sm={3}>
        <Box className={style.itemWrapper}>
          <Box className={style.itemTitle}>Unit Count After</Box>
          <Box className={style.itemValue}>{cycleCountStoreDetails.UnitsCountAfter}</Box>
        </Box>
      </Grid>
      <Grid item xs={12} sm={3}>
        <Box className={style.itemWrapper}></Box>
      </Grid>
    </Grid>
  );
};

export default LensGrid;
