import React, { FunctionComponent, useEffect } from "react";
import { Modal, Grid, Tooltip } from "@mui/material";
import styles from "../common/addPromoCodeModal/AddPromoCodeModal.module.scss";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import {
  GA_TAG_EVENTS,
  GA_TAG_VARIABLE_PRODUCT,
} from "../../../../host/src/constants/google-analytics.constants";
import AddGTMEvent from "../../../../host/src/utils/gtmEvent";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { ViewPromotionProps } from "@/types/ProductDetail.types";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

function ViewPromotion(props: ViewPromotionProps) {
  const { handleClose, isVisible, data } = props;
  const isLoading = useAxiosLoader();

  useEffect(() => {
    AddGTMEvent({
      [GA_TAG_VARIABLE_PRODUCT]: {
        [GA_TAG_EVENTS.VIEW_PROMOTION]: data,
      },
    });
  }, []);

  return (
    <>
      <Modal
        open={isVisible}
        onClose={handleClose}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        data-testid="prescription-addpromocode-modal"
      >
        <div className={styles.innerContainer}>
          <div className={styles.viewPromotionCrossIconContainer}>
            <div>
              <p className={styles.activeTitleViewPromotion}>
                View Available Promotions
              </p>
            </div>
            <div onClick={handleClose} data-testid="close-icon">
              <div className={styles.iconStyle}>
                <IconSVG
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="#4d4d4d"
                  name="modal_cross"
                />
              </div>
            </div>
          </div>
          {isLoading ? (
            <div>Loading...</div>
          ) : (
            <Grid container spacing={2} className={styles.activePromotionsBox}>
              {data?.map((item, index) => {
                return (
                  <Grid
                    item
                    xs={12}
                    sm={6}
                    md={4}
                    className={styles.card}
                    key={`view-card-${index}`}
                  >
                    <Tooltip
                      title={item.DisclaimerMessage}
                      classes={{ tooltip: styles.promoTootltip }}
                    >
                      <p className={styles.cardTitle}>{item?.Code}</p>
                    </Tooltip>
                    <p className={styles.cardDescription}>
                      {item?.Description}
                    </p>
                  </Grid>
                );
              })}
              {data?.length === 0 && (
                <Grid item xs={12} className={styles.noPromotion}>
                  No promotion available
                </Grid>
              )}
            </Grid>
          )}
        </div>
      </Modal>
    </>
  );
}

export default ViewPromotion;
