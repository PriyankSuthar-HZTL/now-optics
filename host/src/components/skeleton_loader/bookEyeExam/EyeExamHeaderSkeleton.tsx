import React from "react";
import { Box, Skeleton, styled } from "@mui/material";

// Styled container to mimic iris_container spacing
const Wrapper = styled(Box)(({ theme }) => ({
  width: "100%",
  maxWidth: 1200,
  margin: "0 auto",
  padding: theme.spacing(0, 2),
}));

const EyeExamHeaderSkeleton: React.FC = () => {
  return (
    <Wrapper>
      {/* Title Skeleton */}
      <Skeleton
        variant="rectangular"
        sx={{
          width: { xs: "70%", md: "40%" },
          height: { xs: 40, md: 46 },
          mx: "auto",
          my: "30px",
        }}
      />

      {/* Stepper Skeleton */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-around",
          width: "100%",
          //   mt: 4,
        }}
      >
        {[1, 2].map((step, index) => (
          <Box
            key={index}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              flex: 1,
              position: "relative",
            }}
          >
            {/* Step Circle */}
            <Skeleton
              variant="circular"
              width={25}
              height={25}
              sx={{ zIndex: 1 }}
            />

            {/* Connector */}
            {index < 1 && (
              <Skeleton
                variant="rectangular"
                height={3}
                sx={{
                  position: "absolute",
                  top: "12px",
                  left: "calc(50% + 16px)",
                  right: "calc(-50% + 16px)",
                }}
              />
            )}

            {/* Label */}
            <Skeleton
              variant="rectangular"
              width={80}
              height={24}
              sx={{ mt: 1.5 }}
            />
          </Box>
        ))}
      </Box>
    </Wrapper>
  );
};

export default EyeExamHeaderSkeleton;
