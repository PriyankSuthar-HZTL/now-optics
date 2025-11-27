import { IconButton } from "@mui/material";
import styles from "./VTOModalSteps.module.scss";
import { VTOBackgroundModal } from "./componets/VTOBackgroundModal";
import { VTOCTA } from "../../vto-cta/CTA";
import { VTOCloseIcon } from "./componets/VTOCloseIcon";
import { useVTOContext } from "@/hooks/useVTOContext";
import { VTOColorComponent } from "../../coponents/VTOColorCoponent";
import { FavoritesButton } from "./componets/FavoritesButton";
import { useEffect, useRef, useState } from "react";
import { VTOLoader } from "../../coponents/VTOLoader";
import { loadFittingBox } from "@root/host/src/utils/fittingbox.util";
import CloseIcon from "@mui/icons-material/Close";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { useUserContext } from "@/contexts/user/user.context";
import { useControlsVisibility } from "../use-controls-visibility";

const SVG_WHITE_STYLE = { style: { fill: "#fff" } };

export const VTOModalStep = () => {
  const { isUser } = useUserContext();
  const { isVisible, displayControls } = useControlsVisibility();

  const {
    addToFavorites,
    currentProduct,
    currentProductVariant,
    handleBuyNowButton,
    handleModalOnClose,
    isProductInFavorites,
    removeFromFavorites,
    getCurrentVariantData
  } = useVTOContext();

  const fitmixRef: any = useRef(null);
  const [showloader, setShowLoader] = useState<boolean>(true);
  const fittingBoxId = "iris-fittingbox-container" + new Date().getTime();

  const openVto = () => {
    let fitmixInstance = (window as any).fitmixInstance;
    if (fitmixInstance) {
      fitmixInstance.startVto('live');
    }
  };

  const stopVto = () => {
    let fitmixInstance = (window as any).fitmixInstance;
    if (fitmixInstance) {
      fitmixInstance.stopVto();
    }
  };
  useEffect(() => {
    let fitmixInstance = (window as any).fitmixInstance;
    if (fitmixInstance) {
      fitmixInstance.setFrame(getCurrentVariantData().sku);
    }
  }, [currentProductVariant]);

  useEffect(() => {
    let initiateFittingBox = async () => {
      const status = await loadFittingBox(getCurrentVariantData().sku, fittingBoxId, fitmixRef, handleModalOnClose);
      if (status) {
        setShowLoader(false);
        openVto();
      }
    }
    initiateFittingBox();

    return () => {
      stopVto();
    }
  }, []);

  return (
    <div className={styles.vto_step_2}>
      <div className={styles.vto} onClick={displayControls}>
        <VTOBackgroundModal />
        <div className={styles.contentContainer}>
          <div className={styles["iframe_wrapper"]}>
            <div id={fittingBoxId} ref={fitmixRef} className={styles.fittingBox}></div>
            {showloader && <VTOLoader />}
            <section
              className={`${styles.content} ${isVisible ? styles.displayed : ""}`}
            >
              <section className={styles.head}>

                <IconButton>
                  <CloseIcon {...SVG_WHITE_STYLE} onClick={handleModalOnClose} />
                </IconButton>
              </section>

              <section className={styles.body}>
                <div className={styles.body__colors}>
                  {currentProduct.variants.map((v, index) => (
                    <VTOColorComponent
                      key={v.id}
                      color_code={v.color}
                      color_variant_index={index}
                    />
                  ))}
                </div>

                {isUser.patient && (
                  <div className={styles["body__actions-group"]}>
                    <IconButton
                      arial-label={
                        isProductInFavorites ? "Unfavorite" : "Favorite"
                      }
                      onClick={
                        isProductInFavorites
                          ? removeFromFavorites
                          : addToFavorites
                      }
                      className={styles.favorite_icon}
                    >
                      {isProductInFavorites ? <FavoriteIcon /> : <FavoriteBorderIcon {...SVG_WHITE_STYLE} />}
                    </IconButton>
                  </div>
                )}

                <div className={styles["body__frame-related-group"]}>
                  {/*TODO - Commented as a part of IR-738, will be uncommented when we will work on share functionality in upcoming release.
                 <ShareButton /> */}

                  <p>
                    {currentProduct.variants[0].title ||
                      currentProduct.variants[0].modelnumber}
                  </p>

                  <IconButton onClick={handleBuyNowButton}>
                    <AddShoppingCartIcon {...SVG_WHITE_STYLE} />
                  </IconButton>
                </div>
              </section>
            </section>
          </div>
          <div className={styles["product_desc"]}>
            <VTOCloseIcon />
            <div className={styles["product_desc_header"]}>
              <h1>{getCurrentVariantData().vTitle}</h1>
              <div className={styles["color_picker"]}>
                {currentProduct.variants.map((v, index) => (
                  <VTOColorComponent
                    key={v.id}
                    color_code={v.color}
                    color_variant_index={index}
                  />
                ))}
              </div>

              <VTOCTA action={handleBuyNowButton}>
                Buy Now
              </VTOCTA>

              <div className={styles.actions}>
                <FavoritesButton />
                {/* TODO - Commented as a part of IR-738, will be uncommented when we will work on share functionality in upcoming release.
               <ShareButton />
                */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
