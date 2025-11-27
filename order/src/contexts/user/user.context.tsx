import React from "react";
import {
    PartialUser,
    USER_TYPE_ASSOCIATE,
    USER_TYPE_PATIENT,
} from "@/types/user.types";

const USER_LS_KEY = "user";
const FAVORITES_LS_KEY = "user-favorites";

export interface UserContextValues {
    favorites: string[];
    isUser: { patient: boolean; associate: boolean };
    user: PartialUser;

    addToFavorites: (variantNumber: string) => void;
    removeFromFavorites: (variantNumber: string) => void;
    updateUser: (user: PartialUser) => void;
}

const UserContext = React.createContext<UserContextValues>({
    favorites: [],
    isUser: { associate: false, patient: false },
    user: {},

    addToFavorites: () => { },
    updateUser: () => { },
    removeFromFavorites: () => { },
});

export const UserContextProvider = ({
    children,
}: {
    children: React.ReactNode;
}): JSX.Element => {
    const [user, setUser] = React.useState<PartialUser>({});
    const [favorites, setFavorites] = React.useState<string[]>([]);

    React.useEffect(() => {
        const userData: PartialUser = JSON.parse(
            localStorage.getItem(USER_LS_KEY) ?? "{}",
        );
        const favoritesData: string[] = JSON.parse(
            localStorage.getItem(FAVORITES_LS_KEY) || "[]",
        );

        setUser(userData);
        setFavorites(favoritesData);

        return () => {
            setUser({});
            setFavorites([]);
        };
    }, []);

    const updateUser = (user: PartialUser): void => {
        localStorage.setItem(USER_LS_KEY, JSON.stringify(user));
        setUser(user);
    };

    const updateFavorites = (data: string[]): void => {
        setFavorites(data);
        localStorage.setItem(FAVORITES_LS_KEY, JSON.stringify(data));
    };

    const addToFavorites = (variantNumber: string): void =>
        updateFavorites([...favorites, variantNumber]);

    const removeFromFavorites = (variantNumber: string): void =>
        updateFavorites(favorites.filter((fav) => fav !== variantNumber));

    const values: UserContextValues = {
        favorites,
        isUser: {
            associate: user?.userType === USER_TYPE_ASSOCIATE,
            patient: user?.userType === USER_TYPE_PATIENT,
        },
        user,

        addToFavorites,
        removeFromFavorites,
        updateUser,
    };

    return <UserContext.Provider value={values}>{children}</UserContext.Provider>;
};

export const useUserContext = () => React.useContext(UserContext);
