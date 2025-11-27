import { FavoritesContextDTO, FavoritesContextProps } from "@/types/favorites.type";
import { createContext, useContext, useState } from "react";


export const FAVORITES_CONTEXT_DEFAULTS: FavoritesContextDTO = {
  favorites: [""],
  setFavorites: (_) => { }
}

export const FavoritesContext = createContext<FavoritesContextDTO>(FAVORITES_CONTEXT_DEFAULTS)

export const FavoritesContextProvider = ({ children }: FavoritesContextProps) => {
  const [favorites, setFavorites] = useState<FavoritesContextDTO["favorites"]>([])

  const CONTEXT_VALUE: FavoritesContextDTO = {
    favorites,
    setFavorites
  };

  return <FavoritesContext.Provider value={CONTEXT_VALUE}>
    {children}
  </FavoritesContext.Provider>

}

export const useFavoritesContext = () => useContext(FavoritesContext);
