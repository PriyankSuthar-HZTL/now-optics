import React, { useMemo, useState } from "react";
import style from "./MyAccountMenu.module.scss";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import editProfile from "../../../../../assets/Images/icons/editProfileIcon.svg";
import Image from "next/image";
import { useRouter } from "next/router";
import { MenuList, Paper, Box, Typography, Popper, Fade } from "@mui/material";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import Avatar from "@mui/material/Avatar";
import { MyAccountMenuPropsDTO } from "@/types/MyAccount.types";
import {
  subMenuItems,
} from "@/constants/account.constants";
import {
  deleteMyAccountProfilePicture,
  getMyAccountProfilePicture,
} from "@/service/myAccountProfile.service";
import dynamic from "next/dynamic";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import MyAccountProfilePictureModal from "../myAccountProfile/myAccountProfilePicture/MyAccountProfilePictureModal";
import {
  ACCEPTED_IMAGE_FORMATS,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { useMyAccount } from "@/contexts/MyAccount/MyAccountContext";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import {
  MyAccountSingleMenuItem,
  MyAccountSubitemsMenuItem,
} from "./MyAccountMenuItem";
import { StantonAccessStatus } from "./StantonAccessStatus";
import { mapMyAccountMenu } from "@/utils/myAccountMenu.utils";
const ConfirmationModal = dynamic(() => import("host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

function Menu(props: MyAccountMenuPropsDTO) {
  const router = useRouter();
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const { showSnackBar } = useSnackBar();
  const [expand, setExpand] = useState<boolean>(false);
  const [profilePicture, setProfilePicture] = React.useState<string | null>(
    null,
  );
  const [open, setOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [deleteModalOpen, setDeleteModalOpen] = React.useState<boolean>(false);
  const [selectedImage, setSelectedImage] = React.useState<string | null>(null);
  const [patientId, setPatientId] = React.useState<string>("");
  const [ViewMenu, setViewMenu] = React.useState<boolean>(false);
  const [file, setFile] = React.useState<File | null>(null);
  const [profilePictureModal, setProfilePictureModal] =
    React.useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>("");
  const userData = useMyAccount();

  function handleChnageCurrentTab(tabName: string) {
    if (tabName != activeTab) {
      setActiveTab(tabName);
    } else setActiveTab("");
  }

  function handleMobileViewCollapse() {
    setViewMenu(false);
  }

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setSelectedImage(null);
    const anchorEl = document.getElementById("avatar");
    setAnchorEl(anchorEl);
    setOpen((previousOpen) => !previousOpen);
  };
  const canBeOpen = open && Boolean(anchorEl);
  const id = canBeOpen ? "transition-popper" : undefined;

  React.useEffect(() => {
    if (
      subMenuItems.MY_ACCOUNT_SUBMENU_PATHS.includes(
        router.query.menuItem as string,
      )
    ) {
      setExpand(true);
    } else {
      setExpand(false);
    }
  }, [router.query.menuItem]);

  React.useEffect(() => {
    if (patientId && patientId !== "") {
      getMyAccountProfilePicture(patientId as string)
        .then((responses: any) => {
          if (!responses.data.Result) return setProfilePicture(null);
          const octetStream = responses.data.Result.FileContents;
          const src = "data:image/jpeg;base64," + octetStream;
          setProfilePicture(src);
        })
        .catch((err) => {
          setProfilePicture(null);
          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor,
          );
        });
    }
  }, [patientId]);

  React.useEffect(() => {
    if (userData?.patientId) {
      setPatientId(userData?.patientId);
    }
  }, [userData]);

  const menuItemList = useMemo(() => {
    const items = [...mapMyAccountMenu(props.menuItems ? props.menuItems.patientMenu : [])];
    return !props.userHasInHousePx
      ? items.filter((it) => it.path !== "ask-a-doctor")
      : items;
  }, [props.userHasInHousePx, props.menuItems]);

  function handleInputFile(event: React.ChangeEvent<HTMLInputElement>): void {
    const { files } = event.target;
    if (files && files.length > 0) {
      const file = files[0];
      const maxSizeBytes = 5 * 1024 * 1024;
      if (
        !ACCEPTED_IMAGE_FORMATS.includes(
          "." + file.name.split(".").pop()?.toLowerCase(),
        )
      ) {
        showSnackBar(
          "Please upload a valid jpeg/jpg/png image file",
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor,
        );
        return;
      } else if (file.size > maxSizeBytes) {
        showSnackBar(
          "Please upload a valid jpeg/jpg/png image file of size less than 5MB",
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor,
        );
      } else {
        setSelectedImage(URL.createObjectURL(file));
        setProfilePictureModal(true);
        setFile(files[0]);
      }
    }
    event.target.value = "";
  }
  function handleUploadClick(
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
  ) {
    setSelectedImage(null);
    const fileInput = document.getElementById("fileInput") as HTMLInputElement;
    fileInput.click();
    setOpen(false);
  }

  async function deleteProfilePicture() {
    const token = await fetchRecaptchaToken("deleteProfilePicture");
    deleteMyAccountProfilePicture(patientId, token)
      .then((response: any) => {
        setProfilePicture("");
        setDeleteModalOpen(false);
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor,
        );
      });
  }

  const viewMyAccountMenu = () => {
    setViewMenu(!ViewMenu);
  };

  return (
    <Box className={style.accountMenuWrapper} data-testid="menu">
      <Paper className={style.inner}>
        <Box className={style.avatarCircle}>
          <Avatar
            className={style.avatarDiv}
            alt="profilePicture"
            src={profilePicture ? profilePicture : ""}
            id="avatar"
          >
            <Typography className={style.avatarLetter}>
              {!profilePicture && userData.name[0]?.toUpperCase()}
            </Typography>
          </Avatar>
          <Box
            className={style.editIcon}
            data-testid="upload-click"
            onClick={profilePicture ? handleClick : handleUploadClick}
          >
            <input
              type="file"
              id="fileInput"
              style={{ display: "none" }}
              onChange={handleInputFile}
              accept={ACCEPTED_IMAGE_FORMATS.join(",")}
            />
            <div>
              <Image
                src={editProfile}
                alt="editProfile"
                height={13}
                width={13}
              />
            </div>
          </Box>
        </Box>
        <Box>
          <Box className={style.menuListContainer}>
            <div className={style.userName}>
              <Typography variant="h5" className={style.accountHolderName}>
                {userData.name}
              </Typography>
            </div>
            <Typography className={style.caption}>
              {userData.isPrimaryAccount
                ? "Primary Account"
                : "Secondary Account"}
            </Typography>
            <StantonAccessStatus />
          </Box>
          <Box>
            <Typography className={style.myAccount}>
              My Account{" "}
              <ExpandMoreIcon
                onClick={() => viewMyAccountMenu()}
                className={style.viewMenuArrowIcon}
              />
            </Typography>{" "}
          </Box>
          <MenuList
            className={`${style.myAccountMenu} ${
              ViewMenu ? style.viewMenu : style.hideMenu
            }`}
          >
            {menuItemList.map((item) =>
              item.subItems.length === 0 ? (
                <MyAccountSingleMenuItem
                  key={item.path}
                  patientId={patientId}
                  {...item}
                  {...(item.path === "my-profile" && {
                    onClick: () => {
                      props.setAccountProfileEdit(false);
                      props.setaddressButtonClick(false);
                    },
                  })}
                />
              ) : (
                <MyAccountSubitemsMenuItem
                  key={item.path}
                  patientId={patientId}
                  {...item}
                  activeTab={activeTab}
                  handleChnageCurrentTab={handleChnageCurrentTab}
                  handleMobileViewCollapse={handleMobileViewCollapse}
                />
              ),
            )}
          </MenuList>
        </Box>
      </Paper>
      <Popper
        id={id}
        open={open}
        anchorEl={anchorEl}
        transition
        className={style.profilePictureDropDown}
      >
        {({ TransitionProps }) => (
          <Fade {...TransitionProps} timeout={350}>
            <Paper className={style.innerDropDown}>
              <Box className={style.innerWrapper}>
                <div className={style.arrow}></div>
                <Typography
                  sx={{ p: 2 }}
                  className={style.item}
                  onClick={handleUploadClick}
                >
                  Update Profile Photo
                </Typography>
                <Typography
                  sx={{ p: 2 }}
                  className={style.item}
                  onClick={() => {
                    setDeleteModalOpen(true);
                    setOpen(false);
                  }}
                >
                  Delete Profile Photo
                </Typography>
              </Box>
            </Paper>
          </Fade>
        )}
      </Popper>

      {deleteModalOpen && (
        <ConfirmationModal
          content="Are you sure you want to delete profile picture?"
          open={deleteModalOpen}
          handleClose={() => {
            setDeleteModalOpen(false);
          }}
          performAction={deleteProfilePicture}
          Id={0}
          btnOneText="CANCEL"
          btnTwoText="YES"
        />
      )}

      <PrimaryModal
        modalOpen={profilePictureModal}
        modalInner={
          <MyAccountProfilePictureModal
            setProfilePictureModal={setProfilePictureModal}
            image={selectedImage ? selectedImage : ""}
            selectedFile={file}
            setProfilePicture={setProfilePicture}
            patientId={patientId}
            setSelectedImage={setSelectedImage}
          />
        }
        cstmStyle={"myAccountProfilePictureModal"}
      />
    </Box>
  );
}

export default Menu;
