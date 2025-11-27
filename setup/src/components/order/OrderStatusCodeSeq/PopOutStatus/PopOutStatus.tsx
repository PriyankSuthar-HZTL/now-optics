import {
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { Select, Grid, InputLabel, MenuItem } from "@mui/material";
import dynamic from "next/dynamic";
import Image from "next/image";
import editIcon from "../../../../../../assets/Images/icons/editIcon.svg";
import deleteIcon from "../../../../../../assets/Images/icons/delete.svg";
import style from "./PopOutStatus.module.scss";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

type Props = {
  tab: string;
  tabHeader: any;
};

// TODO:- Dummy data.Remove it
const popOutData = [
  {
    id: 1,
    sequence: 1,
    statusList: "Lens Ordered",
  },
  {
    id: 1,
    sequence: 1.1,
    statusList: "Lens Delivered",
  },
  {
    id: 3,
    sequence: 1.2,
    statusList: "Lens Received",
  },
];

// TODO:-Dummy header .Remove it
const popOutHeader = [
  {
    id: "SequenceNumber",
    name: "Sequence",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "statusList",
    name: "Status List",
    isSort: true,
    isFilter: true,
    type: "string",
  },
  {
    id: "Action",
    name: "Action",
    isSort: false,
    isFilter: false,
    type: "string",
  },
];

// TODO: REMOVE IT
const orderListOption = [
  {
    Id: 1,
    menuItem: "Lens Ordered",
    description: "Lens Ordered Description",
  },
  {
    Id: 3,
    menuItem: "Lens Delivered",
    description: "Lens Delivered Description",
  },
  {
    Id: 3,
    menuItem: "Lens Received",
    description: "Lens Received Description",
  },
];

const PopOutStatus = (props: any) => {
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  // Todo : Update when API for edit is ready.
  const [selectedRow, setSelectedRow] = useState<any>([
    {
      Id: 3,
      menuItem: "Lens Received",
      description: "Lens Received Description",
    },
  ]);
  const [deletePopOutStatusModal, setDeletePopOutStatusModal] =
    React.useState<boolean>(false);
  const [isPopOutUpdate, setIsPopOutUpdate] = useState(false);

  const handleClose = () => {
    props.setModalPopOutOpen(false);
    if (isPopOutUpdate) {
      props.setModalPopOutOpen(true);
      setIsPopOutUpdate(false);
    }
  };

  const handleDeletePopOutStatusModalOpen = () => {
    // setSelectedJobHubRuleId(Id);// Todo: Set this value when API is ready.
    setDeletePopOutStatusModal(true);
  };

  // TODO: Complete this function to get Grid Data
  const getAllPopOutStatusDataTable = () => {};

  useEffect(() => {
    setSelectedRow([
      {
        Id: 3,
        sequenceNumber: 1.2,
        statusList: "Lens Received",
      },
    ]);
  }, [isPopOutUpdate]);

  return (
    <>
      <Box className={style.popoutContainer}>
        <Box className={style.popOutHeader}>
          <Box className={style.headerLeft} sx={{ display: "flex" }}>
            <Typography className="iris_table_heading">
              Pop Out Status
            </Typography>
          </Box>
          <Box className={style.headerRight}>
            <Button onClick={handleClose}>
              <IconSVG
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="var(--black)"
                name="modal_cross"
              />
            </Button>
          </Box>
        </Box>
        <Box component="form">
          <Box className={style.popOutHeaderButtom} sx={{ display: "flex" }}>
            <Box className={style.headerLeft}>
              <Box className={style.formGroup}>
                <Grid container spacing={2}>
                  <Grid item xs={6} md={6} xl={6}>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="sequenceNumber"
                    >
                      Enter Sequence Number
                    </InputLabel>
                    <TextField
                      id="bISequnceNumber"
                      type="number"
                      className={style.textInput}
                      data-testid="sequence-number"
                      placeholder="Enter Sequence Number"
                      fullWidth
                    />
                  </Grid>
                  <Grid item xs={6} md={6} xl={6}>
                    <InputLabel
                      className={style.inputLabel}
                      htmlFor="ConditionTypeId"
                    >
                      Status List
                    </InputLabel>
                    <Select
                      labelId="bIConditionTypeId"
                      id="bIConditionTypeId"
                      className={style.selectInput}
                      data-testid="payment-category-id"
                      displayEmpty
                      fullWidth
                    >
                      <MenuItem value="" disabled>
                        {" "}
                        <p className={style.disabledMenuItem}>
                          Select the Status List
                        </p>{" "}
                      </MenuItem>
                      {orderListOption.map((option: any) => {
                        return (
                          <MenuItem
                            value={option.Id}
                            key={option.Id}
                            className={style.menuItem}
                          >
                            {option.menuItem}
                          </MenuItem>
                        );
                      })}
                    </Select>
                  </Grid>
                </Grid>
              </Box>
            </Box>

            <Box className={style.headerRight}>
              <Button
                className={style.addButton}
                data-testid="add-new-rule-modal-open-button"
                onClick={() => {
                  alert(`clicked ${isPopOutUpdate ? "Edit" : "Add"}`);
                }}
              >
                {isPopOutUpdate ? "Edit" : "Add"}
              </Button>
            </Box>
          </Box>
        </Box>

        <div className="iris_table">
          <TableContainer sx={{ overflow: "auto" }}>
            <Table sx={{ minWidth: 500 }}>
              <TableHead>
                <TableRow>
                  {popOutHeader.map((header, index) => (
                    <TableCell key={index} className="tableHeadContent">
                      <div className="textIconWrapper">
                        <div
                          data-testid={`sort-button-${header.id}`}
                          className="tableHeadIcons"
                        >
                          {header.isSort ? (
                            <TableSortLabel
                            // TODO - Once sort function added uncomment below
                            // active={orderBy === header.id}
                            // direction={
                            //   orderBy === header.id ? order : "asc"
                            // }
                            >
                              <span className="tableHeadText">
                                {header.name}
                              </span>
                            </TableSortLabel>
                          ) : (
                            <span className="tableHeadText">{header.name}</span>
                          )}
                        </div>
                      </div>
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {isPopOutUpdate === true &&
                  selectedRow.length !== 0 &&
                  selectedRow.map((row: any, index: any) => {
                    return (
                      <TableRow
                        data-testid="user-setup-user-table-rows"
                        key={index}
                      >
                        <TableCell
                          className="tableRowContent"
                          data-testid={`table-cell-first-name`}
                        >
                          {row.sequenceNumber}
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          data-testid={`table-cell-last-name`}
                        >
                          {row.statusList}
                        </TableCell>
                      </TableRow>
                    );
                  })}

                {isPopOutUpdate === false &&
                  popOutData.length !== 0 &&
                  popOutData.map((row, index) => {
                    return (
                      <TableRow
                        data-testid="user-setup-user-table-rows"
                        key={index}
                      >
                        <TableCell
                          className="tableRowContent"
                          data-testid={`table-cell-first-name`}
                        >
                          {row.sequence}
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          data-testid={`table-cell-last-name`}
                        >
                          {row.statusList}
                        </TableCell>

                        <TableCell
                          className="tableRowContent"
                          id={style.actionBtnContainer}
                        >
                          <>
                            <Tooltip title="Edit" placement="top">
                              <Image
                                src={editIcon}
                                height={26}
                                width={28}
                                alt="edit icon"
                                data-testid={"edit-button"}
                                onClick={() => {
                                  setIsPopOutUpdate(true);
                                }}
                              />
                            </Tooltip>
                            <Tooltip title="Delete" placement="top">
                              <Image
                                src={deleteIcon}
                                height={23}
                                width={24}
                                alt="delete icon"
                                data-testid={"delete-button"}
                                onClick={() => {
                                  handleDeletePopOutStatusModalOpen();
                                }}
                              />
                            </Tooltip>
                          </>
                        </TableCell>
                      </TableRow>
                    );
                  })}
              </TableBody>
            </Table>
          </TableContainer>
        </div>

        {deletePopOutStatusModal && (
          <ConfirmationModal
            content="Are you sure you want to delete this pop out status?"
            open={deletePopOutStatusModal}
            handleClose={() => {
              setDeletePopOutStatusModal(false);
            }}
            performAction={() => {}}
            Id={1 && (1 as number)} // Todo : Passed some hard coded id .Remove it.
            btnOneText="CANCEL"
            btnTwoText="DELETE"
          />
        )}
      </Box>
    </>
  );
};

export default PopOutStatus;
