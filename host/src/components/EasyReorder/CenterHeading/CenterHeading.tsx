import { Grid, GridOwnProps } from "@mui/material";
import styles from "./CenterHeading.module.scss";

/**
 * A reusable component that displays a heading and an optional subheading,
 * centered both vertically and horizontally. It also supports an optional
 * smaller heading style for mobile devices.
 *
 * @component
 * @param heading - The main heading text to be displayed.
 * @param subHeading - An optional subheading displayed below the main heading.
 * @param smallerHeadingForMob - Optional flag to apply a smaller heading style for mobile screens.
 * @returns A centered heading and optional subheading, styled with custom SCSS classes.
 */
function CenterHeading({
  heading,
  subHeading = "",
  smallerHeadingForMob = false,
  ...props
}: {
  heading: string;
  subHeading?: string;
  smallerHeadingForMob?: boolean;
} & GridOwnProps) {
  return (
    <Grid
      container
      flexDirection={"column"}
      justifyContent={"center"}
      alignItems={"center"}
      gap={1}
      paddingX={3}
      {...props}
    >
      <h2
        className={`${styles.heading} ${
          smallerHeadingForMob ? styles.smallerForMob : ""
        }`}
      >
        {heading}
      </h2>
      {subHeading.trim() ? (
        <p className={`${styles.subHeading}`}>{subHeading}</p>
      ) : (
        <></>
      )}
    </Grid>
  );
}

export default CenterHeading;
