import React, { useState } from "react";
import style from "./UserPermissionModal.module.scss";
import { Button, Typography } from "@mui/material";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { UserSetupConstants } from "@/constants/userRole.contants";
import PermissionTable from "../PermissionTable/PermissionTable";
import { UserPermissionModalProp } from "@/types/Permission.types";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const UserPermissionModal = (props: UserPermissionModalProp) => {
  const [modalMode, setModalMode] = useState(props.permissionModalMode);
  const [permissionDisabled, setPermissionDisabled] = useState(false);
  const handleClose = () => props.setModalOpen(false);

  const getModalTitle = () => {
    switch (modalMode) {
      case "EDIT":
        return UserSetupConstants.EDIT_USER_PERMISSION;
      case "ADD":
        return UserSetupConstants.ADD_USER_PERMISSION;
      case "VIEW":
        return UserSetupConstants.VIEW_USER_PERMISSION;
    }
  };

  return (
    <div className={style.permissionModalWrapper}>
      <div className={style.headingWrapper}>
        <Typography className={style.headingText} variant="h6" component="h4">
          {getModalTitle()}
        </Typography>
        <Button
          className={style.crossBtn}
          data-testid="add-permission-modal-close-button"
          onClick={handleClose}
        >
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </div>
      <div className={style.subHeadingText}>
        <span>{`Permission Setup for ${props.roleTitle}`}</span>
      </div>
      <div className={style.tableWrapper}>
        <PermissionTable
          handleClose={handleClose}
          permissionModalMode={modalMode}
          permissionDisabled={modalMode === "VIEW"}
          allRolesData={props.allRolesData}
          roleId={props.roleId}
          handleEdit={() => setModalMode("EDIT")}
        />
      </div>
    </div>
  );
};

export default UserPermissionModal;
