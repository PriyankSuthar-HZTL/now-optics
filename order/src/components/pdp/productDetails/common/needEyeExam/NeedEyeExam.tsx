import { Box, Button, Typography } from "@mui/material";
import {
  AppEvents,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { getDetails } from "@root/host/src/utils/getSessionData";
import dynamic from "next/dynamic";
import React, { FunctionComponent, useEffect, useState } from "react";
import style from "./NeedEyeExam.module.scss";
import { useRouter } from "next/router";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

function NeedEyeExam(props: { freeShippingText?: string }) {
  const [userType, setUserType] = useState<string | undefined>();
  const router = useRouter();
  async function getData() {
    const data = await getDetails();
    setUserType(data?.authData?.userType);
  }

  useEffect(() => {
    getData();
    window.addEventListener(AppEvents.LOGIN_SUCCESS, () => {
      getData();
    });
    return () => {
      window.removeEventListener(AppEvents.LOGIN_SUCCESS, () => {});
    };
  }, []);

  return (
    userType !== USER_TYPE.ASSOCIATE && (
      <Box className={style.needEyeExamWrapper} component="section">
        <Box component={"h2"} className={style.heading}>
          Need an Eye Exam?
        </Box>
        <Button
          endIcon={
            <IconSVG
              width="14"
              height="15"
              viewBox="0 0 14 15"
              fill="none"
              name="book_eye_exam"
              strokeWidth="1.6"
              strokeLinecap={"round"}
              strokeLinejoin={"round"}
              stroke="var(--primary-color)"
            />
          }
          onClick={() => {
            router.push("/book-eye-exam");
          }}
        >
          Book Now{" "}
        </Button>
        <Typography
          component="p"
          className={style.note}
          dangerouslySetInnerHTML={{
            __html: props.freeShippingText as string,
          }}
        ></Typography>
      </Box>
    )
  );
}

export default NeedEyeExam;
