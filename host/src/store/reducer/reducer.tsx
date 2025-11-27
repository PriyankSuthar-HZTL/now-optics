import { createSlice } from "@reduxjs/toolkit";

export const rootSlice = createSlice({
  name: "root",
  initialState: {
    products: [],
    totalProductCount: 0,
    autoSuggest: [],
    productOnPage: {},
    loading: false,
    closeDrawer: false
  },
  reducers: {
    setProducts: (state, products) => {
      state.products = products.payload;
    },
    setAutoSuggest: (state, autoSuggest) => {
      state.autoSuggest = autoSuggest.payload;
    },
    setTotalProductCount: (state, action) => {
      state.totalProductCount = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setCloseDrawer: (state, action) => {
      state.closeDrawer = action.payload;
    },
    setProductOnPage: (state, action) => {
      const page = action.payload.page as string;
      const productsList = action.payload.products;
      state.productOnPage = { ...state.productOnPage, [page]: productsList }
    },
    resetProductOnPage: (state) => {
      state.productOnPage = {};
      state.products = [];
      state.totalProductCount = 0;
      state.autoSuggest = [];
      state.loading = false;
      state.closeDrawer = false;
    }
  },
});
