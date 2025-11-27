import { useRouter } from "next/router";
import { Grid, Button } from "@mui/material";
import CenterHeading from "../CenterHeading/CenterHeading";
import styles from "./ProductWrap.module.scss";

/**
 * A layout wrapper component that displays a centered heading, content (children),
 * and a call-to-action button. Used to wrap product-related sections.
 *
 * @param heading - The main heading text displayed at the top of the section.
 * @param btnName - The text displayed on the action button.
 * @param btnURL - The URL to navigate to when the button is clicked.
 * @param mobViewSmall - Optional flag to style the button differently for small mobile views.
 * @param children - The child elements or content to render below the heading.
 * @returns A vertically-aligned container with a heading, content, and a navigation button.
 */
function ProductWrap({
  heading,
  btnName,
  btnURL,
  mobViewSmall = false,
  children,
}: {
  heading: string;
  btnName: string;
  btnURL: string;
  mobViewSmall?: boolean;
  children: React.ReactNode;
}) {
  const router = useRouter();

  return (
    <div className={`${styles.wrapper}`}>
      <Grid
        container
        flexDirection={"column"}
        justifyContent={"center"}
        alignItems={"center"}
        paddingY={{ xs: 3, sm: 5 }}
        paddingX={{ xs: 0, md: 10 }}
        width={"100%"}
      >
        <CenterHeading heading={heading} />
        {children}
        <Button
          className={`${styles.redirect} ${
            mobViewSmall ? styles.smallMobView : ""
          }`}
          aria-label={btnName}
          tabIndex={0}
          onClick={() => router.push(btnURL)}
        >
          {btnName}
        </Button>
      </Grid>
    </div>
  );
}

export default ProductWrap;
