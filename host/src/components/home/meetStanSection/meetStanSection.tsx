import { Section } from "@/types/home.types";
import style from "./meetStanSection.module.scss";
import { Grid } from "@mui/material";
import Image from "next/image";

const MeetStanSection = (props: { pageData: Section[] }) => {
  return (
    <div className={style.meetStanContainer}>
      <Grid container>
        <Grid item xs={5} md={5} className={style.imageContainer}>
          <Image
            src={props.pageData[0].Images[0]?.ImageUrl}
            alt={props.pageData[0].Images[0]?.AltText ?? ""}
            width={479}
            height={400}
          />
        </Grid>
        <Grid
          item
          xs={7}
          md={6}
          lg={5}
          xl={4}
          className={style.headingContainer}
        >
          <h1 className={style.heading}>{props.pageData[0]?.Heading}</h1>
          <p className={style.subHeading}>{props.pageData[0]?.Description}</p>
        </Grid>
      </Grid>
    </div>
  );
};

export default MeetStanSection;
