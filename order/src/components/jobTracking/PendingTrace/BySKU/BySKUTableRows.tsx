import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { Collapse, TableCell, TableRow } from "@mui/material";
import { Fragment, FunctionComponent, useState } from "react";

import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import dynamic from "next/dynamic";
import BySKUNestedTable from "./BySKUNestedTable/BySKUNestedTable";
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;
const ConfirmationModal = dynamic(
  () => import("host/ConfirmationModal"),
  { ssr: false }
) as React.FunctionComponent<ConfirmationModalProps>;

const BySKUTableRow = ({
  data,
  handleCancel,
  canDownLoadFile,
  canViewSheetHistory,
}: {
  data: any;
  handleCancel: Function;
  canViewSheetHistory: boolean;
  canDownLoadFile: boolean;
}) => {
  const [open, setOpen] = useState(false);
  const { showSnackBar } = useSnackBar();

  return (
    <Fragment>
      <TableRow className="tableRowContent">
        <TableCell
          colSpan={8}
          style={
            !open
              ? { paddingBottom: "0px", paddingTop: "0px" }
              : { padding: "10px" }
          }
        >
          <Collapse in={open} timeout="auto" unmountOnExit>
            <BySKUNestedTable data={null} />
          </Collapse>
        </TableCell>
      </TableRow>
    </Fragment>
  );
};

export default BySKUTableRow;
