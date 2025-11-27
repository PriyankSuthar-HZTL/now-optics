import React, { useState, useEffect, useRef } from "react";
import Arrow from "@root/assets/Images/icons/arrow.svg";
import AutoRotateSVG from "@root/assets/Images/icons/auto-rotate.svg";
import FullScreenSVG from "@root/assets/Images/icons/full-screen.svg";
import ZoomIn from "@root/assets/Images/icons/zoom-in.svg";
import ZoomOut from "@root/assets/Images/icons/zoom-out.svg";

import css from "./View360.module.scss";
import { Modal } from "@mui/material";
import { view360PropsType } from "@/types/ProductDetail.types";
import crossIcon from "@root/assets/Images/icons/crossIcon.svg";
import Image from "next/image";
import { useRouter } from "next/router";

const PIXELSPERDEGREE = 3;

const View360 = ({
  numImages,
  isOpen,
  toggle,
  imageUrl,
  sku,
  threeSixtyImages,
}: view360PropsType) => {
  const [dragging, setDragging] = useState<boolean>(false);
  const [imageIndex, setImageIndex] = useState<number>(0);
  const [dragStartIndex, setDragStartIndex] = useState<number>(0);
  const [dragStart, setDragStart] = useState<number | null>(null);
  const [autoRotate, setAutoRotate] = useState<boolean>(false);
  const [isFull, setIsFull] = useState<boolean>(false);
  const [zoomInit, setZoomInit] = useState<number>(95);
  const [zoomValues, setZoomValues] = useState<number>(95);
  const intervalID = useRef<NodeJS.Timeout | null>(null);
  const router = useRouter();

  useEffect(() => {
    document.addEventListener("mousemove", handleMouseMove, false);
    document.addEventListener("mouseup", handleMouseUp, false);

    const pathImages = [];
    for (let index = 0; index < numImages; index++) {
      const operator = index <= 9 ? `0${index}` : `${index}`;
      pathImages.push(`${imageUrl}/${sku}-360-${operator}.jpg`);
    }

    return () => {
      stopInterval();
      document.removeEventListener("mousemove", handleMouseMove, false);
      document.removeEventListener("mouseup", handleMouseUp, false);
    };
  }, [numImages]);

  const startInterval = () => {
    setAutoRotate(true);
    intervalID.current = setInterval(() => moveLeft(null), 500);
  };

  const stopInterval = () => {
    if (intervalID.current) clearInterval(intervalID.current);
    setAutoRotate(false);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    e.persist();
    setDragging(true);
    setDragStart(e.screenX);
    setDragStartIndex(imageIndex);
  };

  const handleMouseUp = () => {
    setDragging(false);
  };

  const updateImageIndex = (currentPosition: number) => {
    const numImage = numImages;
    const pixelsPerImage = PIXELSPERDEGREE * (360 / numImage);
    let dx: number;
    if (dragStart) {
      dx = (currentPosition - dragStart) / pixelsPerImage;
      let index = Math.floor(dx) % numImage;
      if (index < 0) {
        index = numImage + index - 1;
      }
      index = (index + dragStartIndex) % numImage;
      if (index !== imageIndex) {
        setImageIndex(index);
      }
    }
  };

  const handleMouseMove = (e: any) => {
    if (dragging && e) {
      updateImageIndex(e.screenX);
    }
  };

  const moveLeft = (e: React.MouseEvent | null) => {
    if (e && autoRotate) {
      stopInterval();
    }
    setImageIndex((previousIndex) =>
      previousIndex - 1 < 0 || previousIndex - 1 > numImages
        ? numImages
        : previousIndex - 1
    );
  };

  const moveRight = (e: React.MouseEvent) => {
    if (autoRotate && e) {
      stopInterval();
    }
    let newIndex = imageIndex + 1;
    if (newIndex < 0 || newIndex > numImages) {
      newIndex = 0;
    }
    setImageIndex(newIndex);
  };

  const preventDragHandler = (e: React.MouseEvent) => {
    e.preventDefault();
  };

  const onAutoRotate = () => {
    if (autoRotate) {
      stopInterval();
    } else {
      startInterval();
    }
  };

  const onZoomOut = () => {
    let zoomValuesCopy = zoomValues;
    const zoomInitCopy = zoomInit;
    if (zoomValuesCopy <= zoomInitCopy) {
      zoomValuesCopy = zoomInitCopy;
    }
    setZoomValues(zoomValuesCopy - 3);
  };

  const onZoomIn = () => {
    let zoomValuesCopy = zoomValues;
    const zoomInitCopy = zoomInit;
    if (zoomValuesCopy <= zoomInitCopy) {
      zoomValuesCopy = zoomInitCopy;
    }
    setZoomValues(zoomValuesCopy + 3);
  };

  const onFullScreen = () => {
    setIsFull(!isFull);
  };

  const renderImage = () => {
    const index = imageIndex <= 9 ? `0${imageIndex}` : `${imageIndex}`;
    const style = isFull ? {} : { width: `${zoomValues}vh` };

    return (
      <div
        className={` ${isFull ? css.isFullContainer : css.view360}`}
        data-testid="view360"
      >
        {isFull && (
          <Image
            src={crossIcon}
            alt="cross-icon"
            height={24}
            width={24}
            className={css.fullCrossIcon}
            onClick={() => {
              stopInterval();
              toggle();
            }}
            data-testid="view360-cross-icon-full"
          />
        )}
        <div className={css.imageContainer}>
          <Image
            title="360View"
            alt="360View"
            src={threeSixtyImages[Number(index)]}
            style={style}
            data-testid="360View"
            className={css.rotatingImage}
            height={500}
            width={1000}
          />
        </div>
      </div>
    );
  };

  return (
    <Modal
      open={isOpen}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
      className={isFull ? css.fullView360Modal : css.view360Modal}
      onClose={() => {
        toggle();
        stopInterval();
      }}
    >
      <div className={css.view360Container}>
        <Image
          src={crossIcon}
          alt="cross-icon"
          height={24}
          width={24}
          className={css.crossIcon}
          onClick={() => {
            toggle();
            stopInterval();
          }}
          data-testid="view360-cross-icon"
        />
        <div
          className={css.containerPreview}
          onMouseDown={handleMouseDown}
          onDragStart={preventDragHandler}
        >
          {renderImage()}
        </div>

        <div className={`${isFull ? css.actionsFull : css.actions}`}>
          <div onClick={moveRight}>
            <Image
              src={Arrow}
              alt="move-right"
              className={css.leftIcon}
              height={20}
              width={20}
            />
          </div>
          <div onClick={moveLeft}>
            <Image src={Arrow} alt="move-left" height={20} width={20} />
          </div>
          <div onClick={onAutoRotate}>
            <Image
              src={AutoRotateSVG}
              alt="autorotate-icon"
              height={30}
              width={40}
            />
          </div>
          {!isFull && (
            <div onClick={onZoomIn} data-testid="360-zoom-in">
              <Image src={ZoomIn} alt="zoom-in" height={40} width={20} />
            </div>
          )}
          {!isFull && (
            <div onClick={onZoomOut} data-testid="360-zoom-out">
              <Image src={ZoomOut} alt="zoom-in" height={40} width={20} />
            </div>
          )}
          <div onClick={onFullScreen} data-testid="full-screen-svg">
            <Image
              src={FullScreenSVG}
              alt="full-screen-svg"
              height={32}
              width={32}
            />
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default View360;
