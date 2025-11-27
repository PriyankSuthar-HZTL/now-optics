import { Box, Button } from "@mui/material";
import React, { FunctionComponent, useEffect, useState } from "react";
import style from "./modal.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PaperCapturePayload } from "@/types/virtualOptician.types";
import {
  AddPaperCapture,
  getPaperCaptureSubCategoryCode,
} from "@/service/virtualOptician.service";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { ImageCaptureModalDTO } from "@/types/modal.types";
import { useRecaptchaToken } from "../../../../../host/src/hooks/useGoogleRecaptcha";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

function ImageCaptureModal(prop: ImageCaptureModalDTO) {
  const [cameraStarted, setCameraStarted] = useState(false);
  const [showImageCapture, setShowImageCapture] = useState(false);
  const [imageLoaded, setImageLoaded] = useState<boolean>(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [imageCaptureCount, setImageCaptureCount] = useState(0);
  const [imageRotationCount, setImageRotationCount] = useState(0);
  const [subCategoryCode, setSubCategoryCode] = useState<string>("");
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const videoElement = () => document.getElementById("video");
  const canvasElement = (id: string) =>
    document.getElementById("imageCanvas" + id);
  const hiddenCanvasElement = (id: string) =>
    document.getElementById("imageHiddenCanvas" + id);

  const getPaperCaptureSubCategory = () => {
    prop.handleLoading(true);
    getPaperCaptureSubCategoryCode()
      .then((resp: any) => {
        const code = resp.data.Result as string;
        setSubCategoryCode(code);
        prop.handleLoading(false);
      })
      .catch((err) => {
        const msg =
          err.response.data.Error.Message ||
          ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        prop.handleShowMsg(msg, true);
        prop.handleLoading(false);
      });
  };

  useEffect(() => {
    getPaperCaptureSubCategory();
  }, []);

  const handleStartCamera = () => {
    setCameraStarted(true);
  };

  /**
   *  Get webcam stream data and add to video tag
   */
  const lunchWebCam = async () => {
    prop.handleLoading(true);
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: true,
    });
    setStream(stream);
    (videoElement() as HTMLVideoElement).srcObject = stream;
    (videoElement() as HTMLVideoElement).play();
    setShowImageCapture(true);
    prop.handleLoading(false);
  };

  useEffect(() => {
    if (cameraStarted) {
      lunchWebCam();
    }
  }, [cameraStarted]);

  /**
   *  capture video image and draw in canvas
   */
  const captureImage = () => {
    let ctx = (
      canvasElement(`${imageRotationCount + 1}`) as HTMLCanvasElement
    ).getContext("2d") as any;

    let hiddenCtx = (
      hiddenCanvasElement(`${imageRotationCount + 1}`) as HTMLCanvasElement
    ).getContext("2d") as any;

    if (videoElement()) {
      ctx.drawImage(
        videoElement(),
        0,
        0,
        (canvasElement(`${imageRotationCount + 1}`) as HTMLCanvasElement).width,
        150
      );

      hiddenCtx.drawImage(videoElement(), 0, 0, 1200, 900);
      if (imageCaptureCount < 2) {
        setImageCaptureCount(imageCaptureCount + 1);
      }

      setImageRotationCount(imageRotationCount === 1 ? 0 : 1);
      setImageLoaded(true);
    }
  };

  const uploadToPaperCapture = async (payloads: FormData[]) => {
    if (!prop.selectedOrder.PatientId) return;
    prop.handleLoading(true);
    const papercapturePromiseList =
      payloads.length === 2
        ? [
            AddPaperCapture(
              prop.selectedOrder.PatientId,
              payloads[0],
              await fetchRecaptchaToken("add_paper_capture")
            ),
            AddPaperCapture(
              prop.selectedOrder.PatientId,
              payloads[1],
              await fetchRecaptchaToken("add_paper_capture")
            ),
          ]
        : [
            AddPaperCapture(
              prop.selectedOrder.PatientId,
              payloads[0],
              await fetchRecaptchaToken("add_paper_capture")
            ),
          ];

    Promise.all(papercapturePromiseList)
      .then((resp) => {
        prop.handleLoading(false);
        if (resp[0]) {
          const msg =
            resp[0]?.data.SuccessMessage || "Image Captured Successfully";
          prop.handleShowMsg(msg, false);
        }
        const resultValues = resp.map((obj) => obj.data.Result);
        prop.handleSetId(resultValues);
        closeImageCapture();
        prop.handleOnSuccess();
      })
      .catch((err) => {
        const msg =
          err.response.data.Error.Message ||
          ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        prop.handleShowMsg(msg, true);
        prop.handleLoading(false);
      });
  };

  /**
   *  convert unit8array to octate stream
   * @param data
   * @param fileName
   * @param fileType
   * @returns
   */
  const uint8ArrayToFile = (
    data: Uint8Array,
    fileName: string,
    fileType: string
  ) => {
    const blob = new Blob([data], { type: fileType });
    return new File([blob], fileName, { type: fileType });
  };

  /**
   *  convert file data to unit8 array
   * @param blob
   * @returns
   */
  const blobToUnnit8Array = (blob: Blob) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsArrayBuffer(blob);
      reader.onload = function () {
        const unit8ArrayFile = new Uint8Array(reader.result as any);
        resolve(unit8ArrayFile);
      };
    });
  };

  /**
   *  get canvas file data
   * @returns
   */
  const getCanvasData = (id: string) => {
    return new Promise((resolve, reject) => {
      (hiddenCanvasElement(id) as HTMLCanvasElement).toBlob(async (blob) => {
        resolve(blob);
      }, "image/png");
    });
  };

  const getImageBinaryDataAndUpload = async () => {
    const payloadList = [];
    for (let i = 0; i < imageCaptureCount; i++) {
      const blob = await getCanvasData(`${i + 1}`);
      if (blob) {
        const unit8ArrayFile = await blobToUnnit8Array(blob as Blob);
        const fileName = `${Date.now()}.png`;
        const file = uint8ArrayToFile(
          unit8ArrayFile as Uint8Array,
          fileName,
          "image/png"
        );
        const payload: PaperCapturePayload = {
          SubCategoryCode: subCategoryCode,
          Remark: "",
          SmbFile: "",
          StoreId: `${prop.selectedOrder.StoreId}`,
          CartId: null,
          OrderId: `${prop.selectedOrder.Id}`,
        };
        const formData = new FormData();
        formData.append("file", file);
        formData.append("data", JSON.stringify(payload));
        payloadList.push(formData);
      }
    }
    uploadToPaperCapture(payloadList);
  };

  const closeImageCapture = () => {
    if (cameraStarted && stream) {
      stream.getTracks().forEach(function (track) {
        track.stop();
      });
    }
    prop.handleOpen(false);
  };

  const handleCrossBtn = () => {
    closeImageCapture();
    prop.handleClose();
  };

  return (
    <div className={style.imageCaptureMainBox}>
      <Box className={style.imageCaptureHeaderWrapper}>
        <Box className={style.imageCaptureModalHeader}>
          Dispense verification
        </Box>
        <Button className={style.crossBtn} onClick={handleCrossBtn}>
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box className={style.imageCaptureModalContentWrapper}>
        <div className={style.webCamContainer}>
          {cameraStarted && <video width={200} height={200} id="video"></video>}
        </div>
        <div className={style.webCamPictureContainer}>
          <canvas
            id="imageCanvas1"
            width="200"
            height="150"
            className={style.canvasElement}
          ></canvas>
        </div>
        <div className={style.webCamPictureContainer}>
          <canvas
            id="imageCanvas2"
            width="200"
            height="150"
            className={style.canvasElement}
          ></canvas>
        </div>
        <div
          className={style.webCamPictureContainer}
          style={{ display: "none" }}
        >
          <canvas
            id="imageHiddenCanvas1"
            className={style.canvasElement}
            height={900}
            width={1200}
          ></canvas>
        </div>
        <div
          className={style.webCamPictureContainer}
          style={{ display: "none" }}
        >
          <canvas
            id="imageHiddenCanvas2"
            className={style.canvasElement}
            height={900}
            width={1200}
          ></canvas>
        </div>
      </Box>

      <Box mt={6} display="flex" justifyContent="flex-end">
        <Button className={style.historyBtn} onClick={handleStartCamera}>
          Start Camera
        </Button>
        {showImageCapture && (
          <Button className={style.historyBtn} onClick={captureImage}>
            Take Photo
          </Button>
        )}
        {imageLoaded && (
          <Button
            className={style.occActionBtn}
            onClick={getImageBinaryDataAndUpload}
          >
            Upload
          </Button>
        )}
      </Box>
    </div>
  );
}

export default ImageCaptureModal;
