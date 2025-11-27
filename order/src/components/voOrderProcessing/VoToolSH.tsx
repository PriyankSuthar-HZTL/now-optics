import { Box } from "@mui/material";
import React, { useEffect, useRef, useState } from "react";

const VOTOOL_SH_URL = process.env.NEXT_PUBLIC_APP_VO_TOOL_SH;
const VOTOOL_URL = process.env.NEXT_PUBLIC_APP_VO_TOOL_URL;

const VoToolSH = () => {
  const vtSHRef = useRef(null);
  const [src, setSrc] = useState<string>(VOTOOL_SH_URL as string);

  useEffect(() => {
    if (!!vtSHRef.current) {
      const tempSrc = VOTOOL_SH_URL + "?embed=1&domain=" + document.location;
      setSrc(tempSrc);
    }
  }, [vtSHRef]);

  useEffect(() => {
    const eventHandler = function (event: any) {
      if (event.origin === VOTOOL_URL) {
        if (event.data) {
          let eyeData = JSON.parse(JSON.stringify(event.data));
          //left
          if (
            eyeData.left_eye_progressive != undefined &&
            eyeData.left_eye_progressive != "undefined"
          ) {
            localStorage.setItem(
              "left_eye_progressive",
              eyeData.left_eye_progressive
            );
          }

          if (
            eyeData.left_eye_bifocal != undefined &&
            eyeData.left_eye_bifocal != "undefined"
          ) {
            localStorage.setItem("left_eye_bifocal", eyeData.left_eye_bifocal);
          }

          //right
          if (
            eyeData.right_eye_progressive != undefined &&
            eyeData.right_eye_progressive != "undefined"
          ) {
            localStorage.setItem(
              "right_eye_progressive",
              eyeData.right_eye_progressive
            );
          }

          if (
            eyeData.right_eye_bifocal != undefined &&
            eyeData.right_eye_bifocal != "undefined"
          ) {
            localStorage.setItem(
              "right_eye_bifocal",
              eyeData.right_eye_bifocal
            );
          }

          if (eyeData.shimg != undefined && eyeData.shimg != "undefined") {
            localStorage.setItem("shimg", eyeData.shimg);
          }

          if (
            eyeData.left_eye_threshold_image != undefined &&
            eyeData.left_eye_threshold_image != "undefined"
          ) {
            localStorage.setItem(
              "left_eye_threshold_image",
              eyeData.left_eye_threshold_image
            );
          }

          if (
            eyeData.right_eye_threshold_image != undefined &&
            eyeData.right_eye_threshold_image != "undefined"
          ) {
            localStorage.setItem(
              "right_eye_threshold_image",
              eyeData.right_eye_threshold_image
            );
          }
        } else {
          localStorage.removeItem("left_eye_progressive");
          localStorage.removeItem("left_eye_bifocal");
          localStorage.removeItem("right_eye_progressive");
          localStorage.removeItem("right_eye_bifocal");
          localStorage.removeItem("left_eye_threshold_image");
          localStorage.removeItem("right_eye_threshold_image");
          localStorage.removeItem("shimg");
        }
      }
    };

    window.addEventListener("message", eventHandler);
    return () => {
      window.removeEventListener("message", eventHandler);
    };
  }, []);

  return (
    <Box>
      <iframe
        ref={vtSHRef}
        id="theiframeSH"
        width="100%"
        height="550px"
        allow="camera"
        src={src}
      ></iframe>
    </Box>
  );
};

export default VoToolSH;
