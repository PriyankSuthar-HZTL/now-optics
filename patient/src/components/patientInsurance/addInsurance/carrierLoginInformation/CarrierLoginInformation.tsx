import { Box, Grid } from "@mui/material";
import style from "./CarrierLoginInformation.module.scss";
import { CarrierLoginInfoProps } from "@/types/Patient.types";
import {
  phoneFormatRegex,
  phoneFormatReplaceValue,
} from "@root/host/src/constants/common.constants";

const CarrierLoginInformation = (props: CarrierLoginInfoProps) => {
  const { carrierLoginInfo } = props;
  return (
    <div className={style.carrierLoginInfoContainer}>
      <h2 className={style.formHeading}>Carrier Login Information</h2>
      <Box className={style.informationContainer}>
        <Grid container spacing={2}>
          {carrierLoginInfo?.ExamUsername ===
            carrierLoginInfo?.MaterialUsername &&
          carrierLoginInfo?.ExamPassword ===
            carrierLoginInfo?.MaterialPassword ? (
            <>
              <Grid item xs={3} className={style.gridSection}>
                <span className={style.textSection}>Username</span>
              </Grid>
              <Grid item xs={9} className={style.gridSection}>
                <span className={style.dataSection}>
                  {carrierLoginInfo?.ExamUsername
                    ? carrierLoginInfo?.ExamUsername
                    : "-"}
                </span>
              </Grid>
              <Grid item xs={3} className={style.gridSection}>
                <span className={style.textSection}>Password</span>
              </Grid>
              <Grid item xs={9} className={style.gridSection}>
                <span className={style.dataSection}>
                  {carrierLoginInfo?.ExamPassword
                    ? carrierLoginInfo?.ExamPassword
                    : "-"}
                </span>
              </Grid>
            </>
          ) : carrierLoginInfo?.ExamUsername &&
            carrierLoginInfo?.MaterialUsername ? (
            <>
              <Grid item xs={3} className={style.gridSection}>
                <span className={style.textSection}>Exam Username</span>
              </Grid>
              <Grid item xs={9} className={style.gridSection}>
                <span className={style.dataSection}>
                  {carrierLoginInfo?.ExamUsername
                    ? carrierLoginInfo?.ExamUsername
                    : "-"}
                </span>
              </Grid>
              <Grid item xs={3} className={style.gridSection}>
                <span className={style.textSection}>Exam Password</span>
              </Grid>
              <Grid item xs={9} className={style.gridSection}>
                <span className={style.dataSection}>
                  {carrierLoginInfo?.ExamPassword
                    ? carrierLoginInfo?.ExamPassword
                    : "-"}
                </span>
              </Grid>
              <Grid item xs={3} className={style.gridSection}>
                <span className={style.textSection}>Material Username</span>
              </Grid>
              <Grid item xs={9} className={style.gridSection}>
                <span className={style.dataSection}>
                  {carrierLoginInfo?.MaterialUsername
                    ? carrierLoginInfo?.MaterialUsername
                    : "-"}
                </span>
              </Grid>
              <Grid item xs={3} className={style.gridSection}>
                <span className={style.textSection}>Material Password</span>
              </Grid>
              <Grid item xs={9} className={style.gridSection}>
                <span className={style.dataSection}>
                  {carrierLoginInfo?.MaterialPassword
                    ? carrierLoginInfo?.MaterialPassword
                    : "-"}
                </span>
              </Grid>
            </>
          ) : carrierLoginInfo?.ExamUsername ? (
            <>
              <Grid item xs={3} className={style.gridSection}>
                <span className={style.textSection}>Exam Username</span>
              </Grid>
              <Grid item xs={9} className={style.gridSection}>
                <span className={style.dataSection}>
                  {carrierLoginInfo?.ExamUsername
                    ? carrierLoginInfo?.ExamUsername
                    : "-"}
                </span>
              </Grid>
              <Grid item xs={3} className={style.gridSection}>
                <span className={style.textSection}>Exam Password</span>
              </Grid>
              <Grid item xs={9} className={style.gridSection}>
                <span className={style.dataSection}>
                  {carrierLoginInfo?.ExamPassword
                    ? carrierLoginInfo?.ExamPassword
                    : "-"}
                </span>
              </Grid>
            </>
          ) : (
            carrierLoginInfo?.MaterialUsername && (
              <>
                <Grid item xs={3} className={style.gridSection}>
                  <span className={style.textSection}>Material Username</span>
                </Grid>
                <Grid item xs={9} className={style.gridSection}>
                  <span className={style.dataSection}>
                    {carrierLoginInfo?.MaterialUsername
                      ? carrierLoginInfo?.MaterialUsername
                      : "-"}
                  </span>
                </Grid>
                <Grid item xs={3} className={style.gridSection}>
                  <span className={style.textSection}>Material Password</span>
                </Grid>
                <Grid item xs={9} className={style.gridSection}>
                  <span className={style.dataSection}>
                    {carrierLoginInfo?.MaterialPassword
                      ? carrierLoginInfo?.MaterialPassword
                      : "-"}
                  </span>
                </Grid>
              </>
            )
          )}
          <Grid item xs={3} className={style.gridSection}>
            <span className={style.textSection}>Website</span>
          </Grid>
          <Grid item xs={9} className={style.gridSection}>
            <span className={style.dataSection}>
              {carrierLoginInfo?.Website ? carrierLoginInfo?.Website : "-"}
            </span>
          </Grid>
          <Grid item xs={3} className={style.gridSection}>
            <span className={style.textSection}>Phone Number</span>
          </Grid>
          <Grid item xs={9} className={style.gridSection}>
            <span className={style.dataSection}>
              {carrierLoginInfo?.PhoneNumber
                ? carrierLoginInfo?.PhoneNumber.replace(
                    phoneFormatRegex,
                    phoneFormatReplaceValue
                  )
                : "-"}
            </span>
          </Grid>
        </Grid>
      </Box>
    </div>
  );
};

export default CarrierLoginInformation;
