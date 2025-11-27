import React from "react";
import { Store } from "../insurance-plans.interface";
import { getStores } from "./stores.api";

interface PaginatedData {
    isFetchingStores: boolean;
    page: number;
    pageCount: number;
    search: string;
    stores: Store[] | null;
}

const PAGINATED_DATA_INITIAL_STATE: PaginatedData = {
    isFetchingStores: true,
    page: 1,
    pageCount: 0,
    search: "",
    stores: null,
};

const debounce = (fn: Function, ms = 300) => {
    let timeoutId: ReturnType<typeof setTimeout>;

    return function (this: any, ...args: any[]) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => fn.apply(this, args), ms);
    };
};

interface UseStoresListReturn {
    data: PaginatedData;
    loadMoreElementRef: React.RefObject<HTMLSpanElement>;
    onSearchInputChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    updatePage: any
}

/**
 * Hook that fetches the stores from the backend, implements infinite scroll pagination.
 * Searching by term is also possible with this hook.
 */
export const useStoresList = (): UseStoresListReturn => {
    const loadMoreElementRef = React.useRef<any>(null);
    const [data, setData] = React.useState<PaginatedData>(
        PAGINATED_DATA_INITIAL_STATE,
    );

    /** Fetches the stores incrementally based on the page and search term */
    React.useEffect(() => {
        (async () => {
            setData((prev) => ({ ...prev, isFetchingStores: true }));

            const response = await getStores({
                page: data.page,
                search: data.search
            });

            setData((prev) => ({
                ...prev,
                isFetchingStores: false,
                pageCount:
                    response.totalPages === 0 ? prev.pageCount : response.totalPages,
                stores: [...(prev.stores || []), ...response.stores].filter(
                    (store, index) => index === [...(prev.stores || []), ...response.stores].findIndex(
                        other => store.Id === other.Id
                    )),
            }));
        })();
    }, [data.page, data.search]);

    /** Implements intersection observer to handle an UI trigger to fetch more stores when user is scrolling */
    React.useEffect(() => {
        const observer = new IntersectionObserver((entries, observer) => {
            const entry = entries[0];
            entry.isIntersecting &&
                setData((prev) => {
                    const hasNextPage: boolean = prev.page < prev.pageCount;
                    return { ...prev, page: hasNextPage ? prev.page + 1 : prev.page };
                });
        });
        observer.observe(loadMoreElementRef.current);
    }, []);

    const onSearchInputChange = (event: React.ChangeEvent<HTMLInputElement>) =>
        setData({
            ...PAGINATED_DATA_INITIAL_STATE,
            search: event.target.value.trim(),
        });

    const onSearchInputChangeDebounced = debounce(onSearchInputChange, 500);

    const updatePage = () => {
        setData((prev) => {
            const hasNextPage: boolean = prev.page < prev.pageCount;
            return { ...prev, page: hasNextPage ? prev.page + 1 : prev.page };
        });
    }
    return {
        data,
        loadMoreElementRef,
        onSearchInputChange: onSearchInputChangeDebounced,
        updatePage
    };
};
