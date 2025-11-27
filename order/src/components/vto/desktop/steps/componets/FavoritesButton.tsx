import styles from "./VTOComponents.module.scss";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { useVTOContext } from "@/hooks/useVTOContext";
import { IconButton } from "@mui/material";
import { useUserContext } from "@/contexts/user/user.context";

export const FavoritesButton = (): JSX.Element => {
  const { isUser } = useUserContext();
  const { isProductInFavorites, removeFromFavorites, addToFavorites } =
    useVTOContext();

  return (
    <>
      {isUser.patient ? (
        <IconButton
          aria-label="favorite"
          className={`${styles.favorite}`}
          onClick={isProductInFavorites ? removeFromFavorites : addToFavorites}
        >
          {isProductInFavorites ? <FavoriteIcon /> : <FavoriteBorderIcon />}
        </IconButton>
      ) : (
        <></>
      )}
    </>
  );
};
