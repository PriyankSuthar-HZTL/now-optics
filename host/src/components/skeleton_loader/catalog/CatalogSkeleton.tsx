import { Box, Grid, Skeleton } from "@mui/material";
import React from "react";
import styles from "./CatalogSkeleton.module.scss";
import { useRouter } from "next/router";

const generateCatalogPathName = (pathName: string, slug?: string) => {
  if (pathName.includes("[slug]")) {
    const mappedPathName = pathName.replace("[slug]", slug as string);
    return mappedPathName;
  } else {
    return pathName;
  }
};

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

const CatalogSkeleton = () => {
  const router = useRouter();
  const pathname = generateCatalogPathName(
    router.pathname,
    router.query.slug as string
  );
  const isContactLens = pathname.includes("contacts");
  const isOtc =
    pathname.includes("all-eye-health-products") ||
    pathname.includes("vision-supplements") ||
    pathname.includes("eye-care-products") ||
    pathname.includes("computer-blue-light-filtering-glasses");

  return (
    <div className={styles.catalogSkeleton}>
      <div className={styles.container}>
        <Box className={styles.Breadcrumb}>
          <Skeleton variant="text" width={300} height={24} />
        </Box>
        <div className={styles.title}>
          <Skeleton variant="rectangular" height={40} width={175} />
          <Skeleton variant="rectangular" height={30} width={175} />
        </div>
        <div className={styles.itemCount}>
          <Skeleton variant="text" height={25} width={65} />
        </div>
        <ProductsSkeleton
          length={21}
          variant={isContactLens || isOtc ? "cl" : "sg"}
        />
        <div className={styles.loadMore}>
          <Skeleton variant="rectangular" width={100} height={30} />
        </div>
      </div>
    </div>
  );
};

export default CatalogSkeleton;
