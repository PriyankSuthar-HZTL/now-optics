import { Box, Grid, Skeleton } from "@mui/material";
import styles from "./ProductsSkeleton.module.scss";

const ProductsSkeleton = ({
  length,
  variant = "sg",
}: {
  length: number;
  variant?: "cl" | "sg";
}) => {
  return (
    <Box className={styles.list}>
      {[...new Array(length)].map((val, index) => (
        <Grid
          container
          flexDirection={
            variant === "sg" ? "column" : { xs: "row", sm: "column" }
          }
          alignItems={"center"}
          justifyContent={variant === "sg" ? "unset" : "start"}
          gap={3}
          key={index}
        >
          <Grid
            width={
              variant === "sg" ? "100%" : { xs: "calc(50% - 15px)", sm: "100%" }
            }
          >
            <Skeleton
              variant="rectangular"
              width={"100%"}
              className={`${styles["variant"]}`}
            />
          </Grid>
          <Grid
            container
            justifyContent={variant === "sg" ? "space-between" : "center"}
            width={
              variant === "sg" ? "100%" : { xs: "calc(50% - 23px)", sm: "100%" }
            }
            gap={2}
          >
            <Skeleton
              variant="rectangular"
              height={25}
              width={variant === "sg" ? 150 : 250}
            />
            {variant === "sg" ? (
              <Skeleton variant="rectangular" height={25} width={150} />
            ) : (
              <></>
            )}
          </Grid>
        </Grid>
      ))}
    </Box>
  );
};

export default ProductsSkeleton;
