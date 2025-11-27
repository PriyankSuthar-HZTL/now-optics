import { Box, Button } from "@mui/material"
import style from "./Locations.module.scss";
import { StoreSearch } from "../store-search/StoreSearch";
import { useState } from "react";
import { Location } from "./location/Location";
import { statesList } from "./location/PpcStoreHours";

export const Locations = (props: { brand: string, locationData: any[], locationFinderSubheading: string, locationFinderHeading: string, locationFinderButtonText: string, locationCardHeading: string, buttonText: string }) => {
    const [visibleCount, setVisibleCount] = useState(4);
    const [searchText, setSearchText] = useState("");

    const handleLoadMore = () => {
        setVisibleCount(props.locationData.length);
    };

    const getLocationsBySearch = () => {
        return props.locationData.filter(location => {
            return (location.WebDescription.toLowerCase().includes(searchText.toLowerCase()) ||
                location.AddressLine1.toLowerCase().includes(searchText.toLowerCase()) ||
                location.City.toLowerCase().includes(searchText.toLowerCase()) ||
                statesList[location.StateCode.toLowerCase() as keyof typeof statesList].toLowerCase().includes(searchText.toLowerCase()) ||
                location.ZipCode == Number(searchText))
        })
    }

    return (
        <Box className={style.boxContainer}>
            <Box className={style.locationsContainer}>
                <StoreSearch setSearchText={setSearchText} locationFinderSubheading={props.locationFinderSubheading} locationFinderHeading={props.locationFinderHeading} locationFinderButtonText={props.locationFinderButtonText} />

                {(getLocationsBySearch() && getLocationsBySearch().length) ? <Box className={style.title} dangerouslySetInnerHTML={{ __html: props.locationCardHeading }}></Box> : null}
                <Box className={style.list}>
                    {getLocationsBySearch()
                        .slice(0, visibleCount)
                        .map(location => <Location brand={props.brand} key={location.Id} location={location} />)}
                </Box>
                {(getLocationsBySearch() && getLocationsBySearch().length > visibleCount) ? (
                    <Box className={style.loadMoreContainer}>
                        <Button onClick={handleLoadMore} className={style.loadMoreBtn}>{props.buttonText}</Button>
                    </Box>
                ) : null}
                {(getLocationsBySearch() && !getLocationsBySearch().length) ? (
                    <Box className={style.noStoresBox}>
                        <Box className={style.noStoresText}>No Stores Available at this Location</Box>
                        <Box className={style.noStoresSuggestion}>Try Different City, State or Zip Code</Box>
                    </Box>
                ) : null}
            </Box>
        </Box>
    )
}