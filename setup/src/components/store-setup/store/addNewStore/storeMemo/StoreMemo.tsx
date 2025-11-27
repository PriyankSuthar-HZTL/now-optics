import { Card, CardContent, Typography } from '@mui/material';
import styles from "./StoreMemo.module.scss";
import React from 'react'
import { PatientNotes, StoreNotes } from '@/types/Store.types';

function StoreMemo(props: {
  notes: PatientNotes
}) {
  const { notes } = props;
  const [notesData, setNotesData] = React.useState<StoreNotes>({
    Notes: [],
    DoubleBookingNotes: [],
    Age: []
  });
  React.useEffect(() => {
    setNotesData({
      Notes: notes?.Notes,
      DoubleBookingNotes: notes?.DoubleBookingNotes,
      Age: notes?.Age
    })
  }, [notes])

  return (
    <>
      {
        <Card className={styles.storeNotesCard} >
          <Typography component={"h4"} className={styles.title}>Notes</Typography>
          <CardContent>
            <Typography variant="body2" color="text.secondary">
              {
                Object.keys(notesData).length ?
                  Object.keys(notesData).map((key: string) => {
                    return (
                      <div key={key}>
                        <Typography component={"p"} className={styles.notes}>
                          {
                            notesData[key as keyof StoreNotes].join(" ")
                          }
                        </Typography>
                      </div>
                    )
                  }) :
                  <Typography component={"p"} className={styles.notes}>
                    {"No Notes Found"}
                  </Typography>
              }
            </Typography>
          </CardContent>
        </Card>
      }
    </>

  )
}

export default StoreMemo