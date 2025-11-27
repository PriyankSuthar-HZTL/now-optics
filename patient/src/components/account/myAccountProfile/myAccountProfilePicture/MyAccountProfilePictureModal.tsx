import dynamic from "next/dynamic";
import * as React from "react";
import { Typography, Button, Slider } from "@mui/material";
import style from "./MyAccountProfilePictureModal.module.scss";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import Cropper from "react-easy-crop";
import getCroppedImg from "../../../../utils/getCroppedImage";
import { MyAccountProfilePictureModalDTO } from "@/types/MyAccount.types";
import { updateMyAccountProfilePicture } from "@/service/myAccountProfile.service";
import { Area } from "react-easy-crop/types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import { AlertColor } from "@mui/material";
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const MyAccountProfilePictureModal = (
  props: MyAccountProfilePictureModalDTO
) => {
  const [crop, setCrop] = React.useState({ x: 0, y: 0 });
  const [zoom, setZoom] = React.useState(1);
  const { showSnackBar } = useSnackBar();
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const [croppedAreaPixels, setCroppedAreaPixels] = React.useState<Area | null>(
    null
  );

  const onCropComplete = React.useCallback(
    (croppedArea: Area, croppedAreaPixels: Area) => {
      setCroppedAreaPixels(croppedAreaPixels);
    },
    []
  );
  const showCroppedImage = React.useCallback(async () => {
    const {
      setImageFile,
      closeImageCapture,
      setProfilePictureModal,
      setProfilePicture,
    } = props;
    const croppedImage: File | null = await getCroppedImg(
      props.image,
      croppedAreaPixels
    );
    if (props.type == "paperCapture") {
      setImageFile && setImageFile(croppedImage);
      setProfilePictureModal(false);
      setProfilePicture(URL.createObjectURL(croppedImage as File));
      closeImageCapture && closeImageCapture();
      return;
    }
    if (props.patientId) {
      const formData = new FormData();
      formData.append("file", croppedImage as File);
      formData.append("patientId", props.patientId);
      const token = await fetchRecaptchaToken(
        "My_Account_Update_Profile_Picture"
      );
      updateMyAccountProfilePicture(props.patientId, formData, token)
        .then((res) => {
          props.setProfilePictureModal(false);
          props.setProfilePicture(URL.createObjectURL(croppedImage as File));
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  }, [croppedAreaPixels]);

  function handleZoomPlus(): void {
    if (zoom < 3) {
      setZoom(zoom + 0.1);
    }
  }
  function handleZoomMinus(): void {
    if (zoom > 1) {
      setZoom(zoom - 0.1);
    }
  }

  return (
    <div className={style.profilePictureModalWrapper}>
      <div
        className={style.closeIconWrapper}
        onClick={() => {
          props.setProfilePictureModal(false);
          props.setSelectedImage(null);
        }}
      >
        <IconSVG
          width="12"
          height="12"
          viewBox="0 0 15 15"
          fill="#4d4d4d"
          name="modal_cross"
        />
      </div>

      <div className={style.header}>
        <Typography className={style.title}>Select My Photo</Typography>
      </div>
      <div className={style.imagePreviewBody}>
        <Cropper
          image={props.image}
          crop={crop}
          zoom={zoom}
          aspect={1 / 1}
          onCropChange={setCrop}
          onCropComplete={onCropComplete}
          onZoomChange={setZoom}
          style={{
            containerStyle: {
              width: "100%",
              height: "100%",
              backgroundColor: "var(--primary-border)",
            },
          }}
          cropShape={"round"}
          cropSize={{ width: 300, height: 300 }}
          objectFit="vertical-cover"
          minZoom={1}
          maxZoom={3}
          restrictPosition={false}
        />
      </div>
      <div className={style.sliderWrapper}>
        <Typography
          className={style.sliderSign}
          onClick={() => handleZoomMinus()}
        >
          -
        </Typography>
        <Slider
          className={style.slider}
          value={zoom}
          min={1}
          max={3}
          step={0.1}
          aria-labelledby="Zoom"
          onChange={(e, zoom) => setZoom(Number(zoom))}
        />{" "}
        <Typography
          className={style.sliderSign}
          onClick={() => handleZoomPlus()}
        >
          +
        </Typography>
      </div>
      <div className={style.actionsWrapper}>
        {props.type == "paperCapture" ? (
          <Button
            className={style.uploadBtn}
            onClick={() => {
              props.setProfilePictureModal(false);
              props.setSelectedImage(null);
            }}
          >
            Retry
          </Button>
        ) : (
          <Button
            className={style.uploadBtn}
            onClick={() => {
              props.setProfilePictureModal(false);
              props.setSelectedImage(null);
            }}
          >
            Cancel
          </Button>
        )}
        <Button
          onClick={() => {
            showCroppedImage();
          }}
          data-testid="save-btn"
          className={style.saveBtn}
        >
          {" "}
          Save
        </Button>
      </div>
    </div>
  );
};

export default MyAccountProfilePictureModal;
