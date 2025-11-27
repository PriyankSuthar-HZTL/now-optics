import { Box, Button } from "@mui/material";
import React, { FunctionComponent, useEffect, useState } from "react";
import style from "./imageCaptureModal.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { ImageCaptureModalDTO } from "@/types/paperCapture.types";
import Image from "next/image";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

function ImageCaptureModal(props: ImageCaptureModalDTO) {
  const { handleOpen, imageFile, setImageFile, cameraStarted, handleClose } =
    props;
  const [showImageCapture, setShowImageCapture] = useState(false);
  const [selectedImage, setSelectedImage] = React.useState<string>("");
  const [file, setFile] = React.useState<File | null>(null);
  const [imageLoaded, setImageLoaded] = useState<boolean>(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const videoElement = () => document.getElementById("video");
  const canvasElement = () => document.getElementById("imageCanvas");
  const hiddenCanvasElement = () =>
    document.getElementById("imageHiddenCanvas1");

  /**
   *  Get webcam stream data and add to video tag
   */
  const lunchWebCam = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: true,
    });
    setStream(stream);
    (videoElement() as HTMLVideoElement).srcObject = stream;
    (videoElement() as HTMLVideoElement).play();
    setShowImageCapture(true);
  };

  useEffect(() => {
    if (cameraStarted) {
      lunchWebCam();
    }
  }, [cameraStarted]);

  /**
   *  capture video image and draw in canvas
   */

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
  const getCanvasData = () => {
    return new Promise((resolve, reject) => {
      (hiddenCanvasElement() as HTMLCanvasElement).toBlob(async (blob) => {
        resolve(blob);
      }, "image/png");
    });
  };

  const closeImageCapture = () => {
    if (cameraStarted && stream) {
      stream.getTracks().forEach(function (track) {
        track.stop();
      });
    }
    handleOpen(false);
  };

  const handleCrossBtn = () => {
    closeImageCapture();
    handleClose();
  };

  const captureImage = async () => {
    let ctx = (canvasElement() as HTMLCanvasElement).getContext("2d") as any;

    let hiddenCtx = (hiddenCanvasElement() as HTMLCanvasElement).getContext(
      "2d"
    ) as any;

    if (videoElement()) {
      ctx.drawImage(
        videoElement(),
        0,
        0,
        (canvasElement() as HTMLCanvasElement).width,
        150
      );
      hiddenCtx.drawImage(videoElement(), 0, 0, 1200, 900);
      setImageLoaded(true);
      const blob = await getCanvasData();
      if (blob) {
        const unit8ArrayFile = await blobToUnnit8Array(blob as Blob);
        const fileName = `${Date.now()}.png`;
        const file = uint8ArrayToFile(
          unit8ArrayFile as Uint8Array,
          fileName,
          "image/png"
        );
        setFile(file);
        setSelectedImage(URL.createObjectURL(file));
      }
    }
  };
  const uploadImage = () => {
    if (file != null) {
      setImageFile && setImageFile(file);
    }
    closeImageCapture();
  };

  return (
    <div className={style.imageCaptureMainBox}>
      <Box className={style.imageCaptureHeaderWrapper}>
        <Box className={style.imageCaptureModalHeader}>Image Upload</Box>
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
          {cameraStarted && <video width={300} height={200} id="video"></video>}
        </div>
        <div className={style.webCamPictureContainer}>
          <canvas
            id="imageCanvas"
            width="200"
            height="150"
            className={style.canvasElement}
            style={{ display: "none" }}
          ></canvas>
          {selectedImage != "" && (
            <Image
              src={selectedImage}
              width={260}
              height={200}
              alt="captured-image"
            />
          )}
          {imageFile && selectedImage == "" && (
            <Image
              src={URL.createObjectURL(imageFile)}
              width={260}
              height={200}
              alt="image-captured"
            />
          )}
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
      </Box>

      <Box mt={6}>
        {showImageCapture && (
          <Button className={style.historyBtn} onClick={captureImage}>
            {imageFile == null && selectedImage == ""
              ? "Take Picture"
              : "Retake"}
          </Button>
        )}
        {(imageFile || imageLoaded) && (
          <Button className={style.occActionBtn} onClick={uploadImage}>
            Upload
          </Button>
        )}
      </Box>
    </div>
  );
}

export default ImageCaptureModal;
