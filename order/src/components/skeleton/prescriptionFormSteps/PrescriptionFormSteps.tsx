import { Skeleton } from "@mui/material";

import styles from "./PrescriptionFormSteps.module.scss";

const PrescriptionFormStepsSkeleton = (props: { error?: boolean }) => {
  if (props.error) {
    return null;
  }

  return (
    <>
      {Array(4)
        .fill(0)
        .map((_, i) => (
          <div key={i} className={styles.skeletonContainer}>
            <Skeleton
              className={styles.circularSkelton}
              key={`${i}_avtar`}
              variant="circular"
              width={40}
              height={40}
            />
            <div className={styles.skeletonWrapper}>
              <div className={styles.skeletonTitle}>
                <Skeleton
                  key={`${i}_title`}
                  animation="wave"
                  height={20}
                  width="60%"
                />
                <div className={styles.skeletonPrice}>
                  <Skeleton
                    key={`${i}_price`}
                    animation="wave"
                    height={20}
                    width={"12%"}
                  />
                  <Skeleton
                    key={`${i}_discounted_price`}
                    animation="wave"
                    height={20}
                    width={"12%"}
                  />
                </div>
              </div>
              <div className={styles.skeletonPointsWrapper}>
                <div className={styles.skeletonPoints}>
                  <Skeleton
                    className={styles.circularSkelton}
                    key={`${i}_bullet_point_1`}
                    variant="circular"
                    width={20}
                    height={20}
                  />
                  <div className={styles.skeletonPoint}>
                    <Skeleton
                      key={`${i}_bullet_point_text_1`}
                      animation="wave"
                      height={20}
                      width="80%"
                    />
                  </div>
                </div>
                <div className={styles.skeletonPoints}>
                  <Skeleton
                    className={styles.circularSkelton}
                    key={`${i}_bullet_point_2`}
                    variant="circular"
                    width={20}
                    height={20}
                  />
                  <div className={styles.skeletonPoint}>
                    <Skeleton
                      key={`${i}_bullet_point_text_2`}
                      animation="wave"
                      height={20}
                      width="80%"
                    />
                    <Skeleton
                      key={`${i}_bullet_point_text_2_continue`}
                      animation="wave"
                      height={20}
                      width="40%"
                    />
                  </div>
                </div>
                <div className={styles.skeletonPoints}>
                  <Skeleton
                    className={styles.circularSkelton}
                    key={`${i}_bullet_point_3`}
                    variant="circular"
                    width={20}
                    height={20}
                  />
                  <div className={styles.skeletonPoint}>
                    <Skeleton
                      key={`${i}_bullet_point_text_3`}
                      animation="wave"
                      height={20}
                      width="80%"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
    </>
  );
};

export default PrescriptionFormStepsSkeleton;
