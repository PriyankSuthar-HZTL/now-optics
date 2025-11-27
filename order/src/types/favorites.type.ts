import { VariantItem } from "./catalog.type";

export interface FavoritesContextDTO {
  favorites: string[] | VariantItem[];
  setFavorites: (favs: string[] | VariantItem[]) => void;
}
export interface FavoritesContextProps {
  children: React.ReactNode
}
