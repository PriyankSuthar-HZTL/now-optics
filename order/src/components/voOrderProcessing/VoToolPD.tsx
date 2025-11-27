import { Box } from "@mui/material";
import React, { useEffect, useRef, useState } from "react";

const VOTOOL_PD_URL = process.env.NEXT_PUBLIC_APP_VO_TOOL_PD;
const VOTOOL_URL = process.env.NEXT_PUBLIC_APP_VO_TOOL_URL;

const VoToolPD = () => {
  const vtPDRef = useRef<HTMLIFrameElement | null>(null);
  const [src, setSrc] = useState<string>(VOTOOL_PD_URL as string);

  useEffect(() => {
    if (!!vtPDRef.current) {
      const tempSrc = VOTOOL_PD_URL + "?embed=1&domain=" + document.location;
      setSrc(tempSrc);
    }
  }, [vtPDRef]);

  useEffect(() => {
    const eventHandler = function (event: any) {
      if (event.origin === VOTOOL_URL) {
        if (event.data) {
          let eyeData = JSON.parse(JSON.stringify(event.data));
          if (
            eyeData.left_eye != undefined &&
            eyeData.left_eye != "undefined"
          ) {
            localStorage.setItem("left_pd", eyeData.left_eye);
          }

          if (
            eyeData.right_eye != undefined &&
            eyeData.right_eye != "undefined"
          ) {
            localStorage.setItem("right_pd", eyeData.right_eye);
          }

          if (eyeData.pdimg != undefined && eyeData.pdimg != "undefined") {
            localStorage.setItem("pdimg", eyeData.pdimg);
          }
        } else {
          localStorage.removeItem("left_pd");
          localStorage.removeItem("right_pd");
          localStorage.removeItem("pdimg");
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
        ref={vtPDRef}
        id="myIframe"
        width="100%"
        height="550px"
        allow="camera"
        src={src}
      ></iframe>
    </Box>
  );
};

export default VoToolPD;
