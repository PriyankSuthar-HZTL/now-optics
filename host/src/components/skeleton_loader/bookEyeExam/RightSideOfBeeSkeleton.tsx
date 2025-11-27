import React from "react";
import { Box, Skeleton } from "@mui/material";

export default function RightSideBEESkeleton() {
  return (
    <Box
      sx={{
        width: "100%",
        border: "1px solid #e0e0e0",
        padding: "34px 30px",
        backgroundColor: "#fff",
        borderRadius: "10px",
      }}
    >
      {/* Exam Overview title */}
      <Skeleton variant="text" width="60%" height={38} />

      {/* Cancel appointment link */}
      {/* <Skeleton variant="text" width="40%" height={24} sx={{ mt: 3 }} /> */}

      {/* Store name */}
      <Skeleton variant="text" width="80%" height={24} sx={{ mt: 3 }} />

      {/* Physicians location */}
      {/* <Skeleton variant="text" width="60%" height={20} sx={{ mt: 1 }} /> */}

      {/* Change location button */}
      <Skeleton
        variant="rounded"
        width={150}
        height={36}
        sx={{ mt: 2, borderRadius: "5px" }}
      />

      {/* Address */}
      {/* <Skeleton variant="text" width="90%" height={20} sx={{ mt: 2 }} />
      <Skeleton variant="text" width="50%" height={20} /> */}

      {/* Selections section */}
      <Skeleton variant="text" width="40%" height={20} sx={{ mt: 4 }} />
      <Skeleton variant="text" width="80%" height={18} />
      <Skeleton variant="text" width="70%" height={18} />
    </Box>
  );
}
