import React, { useState } from 'react'
import { Box, Chip } from '@mui/material'
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import styles from './Information.module.scss'
import style from '../Five9.module.scss'
import { informationDTO } from '@/types/five9.type';

const Information = (props: informationDTO) => {
  const [getCopyCallId, setCopyCallId] = useState<boolean>(false);

  const copyToClipboardCallId = () => {
    setTimeout(() => {
      setCopyCallId(false);
    }, 2000);
    setCopyCallId(true);
    let _callId = props.call_id !== undefined && props.call_id !== null && props.call_id !== '' ? props.call_id.toString() : '';
    navigator?.clipboard?.writeText(_callId);
  }

  const getStoreNoteData = (note: string[] | null) => {
    return note?.map((item: string, i: number) => <div key={i}>{item && item}</div>);
  }

  return (
    <Box
      className={`${style.main} cardSection ${style.boxContainer}`}
      sx={{ marginRight: "20px" }}
    >
      <div>
        <div className={styles.openingScript}>
          <div className={styles.contentHeading}>Opening Script:</div>
          <div className={`${styles.contentCopy}`}>
            <Chip
              label={"Call ID:" + props?.call_id}
              onDelete={copyToClipboardCallId}
              deleteIcon={
                <ContentCopyIcon className={styles.icon20} />
              }
            />
            {getCopyCallId && (
              <CheckCircleOutlineIcon className={styles.copiedIcon} />
            )}
          </div>
        </div>
        <p className={styles.contentCard}>
          {props.getOpeningScriptData && props.getOpeningScriptData}
        </p>
      </div>

      <div>
        <div className={styles.contentHeading}>Special Notes:</div>
        <p className={styles.contentCard}>
          {props.getStoreNote ? getStoreNoteData(props.getStoreNote?.Notes) : ""}
          {props.getStoreNote ? getStoreNoteData(props.getStoreNote?.Age) : ""}
          {props.getStoreNote
            ? getStoreNoteData(props.getStoreNote?.DoubleBookingNotes)
            : ""}
        </p>
      </div>

      <div>
        <div className={styles.contentHeading}>Landmarks:</div>
        <p className={styles.contentCard}>
          {props.getSelectedData ? props.getSelectedData.LandMarks : ""}
        </p>
      </div>
    </Box>
  )
}

export default Information