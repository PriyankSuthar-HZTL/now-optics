import React from "react";
import { Box, Grid, Stack, Skeleton, Button } from "@mui/material";
import { DayCalendarSkeleton } from "@mui/x-date-pickers";

export const LeftSideBEESkeletonLoader = ({
  fromHome = true,
}: {
  fromHome?: boolean;
}) => {
  return (
    <Box
      sx={{
        width: "100%",
        border: fromHome ? "1px solid #d3d3d3" : "none",
        padding: fromHome ? "30px" : "0",
        backgroundColor: fromHome ? "#fff" : "transparent",
        borderRadius: fromHome ? "10px" : "0",
        marginRight: fromHome ? "20px" : "0",
      }}
      aria-label="Loading booking options"
      role="status"
      aria-busy="true"
    >
      {/* Placeholder for ExamForWhomChooser */}
      <Box mb=".5rem">
        <Skeleton variant="rectangular" height={30} sx={{width: { xs: "100%", sm: "50%" }}}/>
      </Box>

      {/* Placeholder for ExamTypeChooser buttons */}
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 2,
        }}
        aria-label="Loading exam types"
      >
        {[...Array(2)].map((_, idx) => (
          <Skeleton
            key={idx}
            variant="rectangular"
            height={60}
            sx={{ borderRadius: 1, flexShrink: 0, margin: "10px 0px", width: { xs: "100%", sm: "30%" }}}
          />
        ))}
      </Box>

      <Box mt="40px">
        <Skeleton variant="rectangular" width="35%" height={38} />
      </Box>

      <Grid container spacing={2} mt="16px">
        <Grid item xs={12} md={6} sm={12}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Skeleton
              variant="rectangular"
              width="100%"
              height={30}
              sx={{ maxWidth: "280px" }}
            />
            <DayCalendarSkeleton
              sx={{ width: "100%", height: 250, borderRadius: 2 }}
              loading={true}
            />
          </Box>
        </Grid>
        <Grid item xs={12} md={6} sm={12}>
          <Box
            mb={2}
            sx={{
              display: "flex",
              justifyContent: "center",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Skeleton variant="rectangular" width="60%" height={20} />
            <Skeleton
              variant="rectangular"
              width="40%"
              height={24}
              sx={{ marginBottom: "20px", marginTop: "8px" }}
            />
            <Skeleton
              variant="rectangular"
              width="100%"
              height={40}
              sx={{ marginBottom: "16px" }}
            />

            <Grid container spacing={1}>
              {[...Array(8)].map((_, index) => (
                <Grid item xs={6} sm={3} md={6} lg={3} key={index}>
                  <Skeleton
                    variant="rectangular"
                    width="100%"
                    height={40}
                    sx={{ borderRadius: 1, marginBottom: "10px" }}
                  />
                </Grid>
              ))}
            </Grid>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};
