export interface CustomerProductSearchProps {
    searchResult?: SearchResult
    autoSuggestResult?: string[]
    searchTerm?: string
    resetSearch?: () => void
    closeDrawer?: (redirect: boolean) => void
    isInsideDrawer?: boolean
    isRedirect?: boolean
}

export interface SearchResult {
    products: any
    numberOfProducts: number
    redirect?: any
}