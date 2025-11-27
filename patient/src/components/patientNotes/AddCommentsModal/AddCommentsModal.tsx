import dayjs from "dayjs";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useForm, Controller } from "react-hook-form";
import { FunctionComponent, useEffect, useState } from "react";

import CalendarIcon from "@root/assets/Images/icons/calendar.svg";
import ClockIcon from "@root/assets/Images/icons/clock.svg";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { EmptyScreen } from "@/components/common/myAccountEmptyScreen/EmptyScreen";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  addNoteComments,
  getNoteComments,
  getNotesCategory,
} from "@/service/notes.service";
import { DateTimePicker, LocalizationProvider } from "@mui/x-date-pickers";
import {
  PatientNoteCommentsHeader,
  NOTES_ERROR_MESSAGE,
} from "@/constants/patientNotes.constant";
import {
  DATE_TIME_FORMAT,
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import {
  AddCommentsModalProps,
  AddCommentsType,
  NoteCommentsType,
} from "@/types/notes.types";
import {
  AlertColor,
  Box,
  Button,
  Divider,
  FormHelperText,
  MenuItem,
  Modal,
  Select,
  TextField,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

import style from "./AddCommentsModal.module.scss";
import { useAppSelector } from "@root/host/src/store/useStore";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const AddCommentsModal = (props: AddCommentsModalProps) => {
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  const [cateogryOptions, setCategoryOptions] = useState([]);
  const [storeId, setStoreId] = useState<number | null>(null);
  const { currentNoteId, category, modalOpen, setModalOpen, currentNote } =
    props;
  const [comments, setComments] = useState<NoteCommentsType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [showAddCommentsContent, setShowAddCommentsContent] =
    useState<boolean>(false);
  const { showSnackBar } = useSnackBar();
  const {
    formState: { errors },
    register,
    handleSubmit,
    control,
  } = useForm({
    defaultValues: {
      note: "",
      datetime: dayjs(),
    },
  });

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      localStorage?.getItem("selectedStore")
    ) {
      setStoreId(
        JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
      );
    }
  }, [typeof window !== "undefined" && localStorage.getItem("selectedStore")]);

  const getComments = async () => {
    getNoteComments(currentNoteId)
      .then((response) => {
        const data = response?.data?.Result;
        setComments(data);
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    getComments();

    return () => {
      setComments([]);
      setShowAddCommentsContent(false);
    };
  }, []);

  const getCategoryOptions = async () => {
    await getNotesCategory()
      .then((res) => {
        setCategoryOptions(res.data?.Result);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    getCategoryOptions();
  }, []);

  const handleClose = () => {
    setModalOpen(false);
    setShowAddCommentsContent(false);
  };

  const onAddComments = (data: AddCommentsType) => {
    // TODO :- Get createdAtStoreId from host
    const payload = {
      patientNoteId: currentNoteId,
      comment: data?.note,
      createdAtStoreId: storeId,
    };

    addNoteComments(payload)
      .then((response) => {
        if (response?.status === 201) {
          handleClose();
          showSnackBar(
            response?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        }
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const showAddCommentsForm = () => setShowAddCommentsContent(true);

  return (
    <Modal
      open={modalOpen}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <div className={style.modalContainer}>
        <div className={style.headingwrapper}>
          <h2
            className={"iris_table_heading"}
            data-testid={"add-note-heading-text"}
          >
            View Note
          </h2>
          <div
            className={style.closeIconWrapper}
            onClick={handleClose}
            data-testid={"add-note-cross-button"}
          >
            <IconSVG
              width="12"
              height="12"
              viewBox="0 0 15 15"
              fill="#4d4d4d"
              name="modal_cross"
            />
          </div>
        </div>
        <Divider className={style.lineColor} />
        <div className={style.noteStyle}>
          <Box className={style.fieldWrapper} mt={6}>
            <Typography className={style.label}>{"Category"}</Typography>
            <Select
              className={`${style.textField} ${style.disabled}`}
              disabled
              fullWidth
              value={currentNote?.Category}
            >
              {cateogryOptions.map(({ Description }, index) => {
                return (
                  <MenuItem key={index} value={Description}>
                    {Description}
                  </MenuItem>
                );
              })}
            </Select>
          </Box>
          <Box className={style.fieldWrapper} mt={6}>
            <Typography className={style.label}>{"Date and Time"}</Typography>
            <Controller
              control={control}
              name="datetime"
              render={({ field: { value } }) => (
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DateTimePicker
                    className={`${style.dateTimeInput} ${style.disabled}`}
                    disabled
                    value={dayjs(currentNote?.Date)}
                    data-testid={"add-notes-date-time-picker"}
                    slots={{
                      openPickerIcon: () => {
                        return (
                          <div className={style.dateTimeIconWrapper}>
                            <Image
                              src={CalendarIcon}
                              alt="date"
                              height={24}
                              width={24}
                              className={style.iconStyle}
                              color="black"
                            />
                            <Image
                              src={ClockIcon}
                              alt="time"
                              height={24}
                              width={24}
                              className={style.iconStyle}
                              color="black"
                            />
                          </div>
                        );
                      },
                    }}
                  />
                </LocalizationProvider>
              )}
            />
          </Box>
        </div>
        <div className={style.noteFieldStyle}>
          <Box className={style.fieldWrapper} mt={12}>
            <Typography className={style.label}>{"Note"}</Typography>
            <TextField
              className={`${style.textField} ${style.disabled}`}
              multiline={true}
              rows={3}
              disabled
              fullWidth
              value={currentNote?.Summary}
            />
          </Box>
        </div>
        <div
          className={`iris_table ${style.tableWrapper}`}
          style={{ maxHeight: showAddCommentsContent ? "40vh" : "70vh" }}
        >
          <TableContainer sx={{ overflow: "auto" }}>
            <Table className={style.table}>
              <TableHead>
                <TableRow>
                  {PatientNoteCommentsHeader.map((header, index) => (
                    <TableCell key={index} className="tableHeadContent">
                      <div className="textIconWrapper">
                        <span
                          className="tableHeadText"
                          data-testid={`notes-table-${header.id}`}
                        >
                          {header.name}
                        </span>
                      </div>
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {comments.length > 0 ? (
                  comments.map((row: NoteCommentsType, index) => {
                    return (
                      <TableRow key={index}>
                        <TableCell
                          className="tableRowContent"
                          data-testid={`notes-table-datetime-${row?.Id}`}
                        >
                          {dayjs(row?.Date).format(DATE_TIME_FORMAT)}
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          data-testid={`notes-table-createdBy-${row?.Id}`}
                        >
                          {row?.CreatedBy}
                        </TableCell>
                        <TableCell
                          className="tableRowContent"
                          data-testid={`notes-table-comment-${row?.Id}`}
                        >
                          {row?.Comment}
                        </TableCell>
                      </TableRow>
                    );
                  })
                ) : loading ? (
                  <EmptyScreen actions={false} message={LOADING} />
                ) : (
                  <EmptyScreen actions={false} message={NO_RECORD_FOUND} />
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </div>
        {!showAddCommentsContent && !isCDC && (
          <Button
            className={`${style.addCommentNoteButton} rightAlignedActionBtn`}
            onClick={showAddCommentsForm}
            variant="contained"
            data-testid={`notes-show-add-comments-form`}
          >
            ADD NOTE
          </Button>
        )}
        {showAddCommentsContent && (
          <form
            onSubmit={handleSubmit((data) => {})}
            className={style.modalContent}
          >
            <div className={style.line}>
              <Divider className={style.lineColor} />
            </div>
            <Box className={style.fieldWrapper}>
              <Typography className={style.label}>{"Note"}</Typography>
              <TextField
                className={style.textField}
                multiline={true}
                placeholder="Enter note/comment"
                rows={3}
                fullWidth
                error={!!errors?.note?.message}
                {...register("note", {
                  required: NOTES_ERROR_MESSAGE.NOTES_REQUIRED,
                })}
              />
              {errors?.note && (
                <FormHelperText
                  error={!!errors?.note}
                  data-testid="add-notes-form-error-note"
                >
                  {errors?.note?.message}
                </FormHelperText>
              )}
            </Box>
            <Button
              className={`rightAlignedActionBtn ${style.submitButton}`}
              onClick={handleSubmit(onAddComments)}
              variant="contained"
              data-testid={`notes-submit-button`}
            >
              SUBMIT
            </Button>
          </form>
        )}
      </div>
    </Modal>
  );
};

export default AddCommentsModal;
