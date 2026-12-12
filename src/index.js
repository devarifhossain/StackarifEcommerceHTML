import React from "react";
import { createRoot } from "react-dom/client";
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { HelmetProvider } from "react-helmet-async";
import { fetchProducts } from "./redux/actions/productActions";
import rootReducer from "./redux/reducers/rootReducer";
import products from "./data/products.json";
import App from "./App";
import "./assets/scss/style.scss";

// CSS for the modern widget libraries (formerly imported from SCSS).
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import "swiper/css/free-mode";
import "animate.css";
import "lightgallery/css/lightgallery.css";

// --- redux-localstorage-simple replacement ---------------------------------
const STORAGE_KEY = "stackarif-redux-state";
const PERSISTED_KEYS = ["cartData", "wishlistData", "compareData", "currencyData", "multilanguage"];

const loadPersistedState = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : undefined;
  } catch {
    return undefined;
  }
};

const persistState = store => next => action => {
  const result = next(action);
  try {
    const state = store.getState();
    const slice = {};
    PERSISTED_KEYS.forEach(key => {
      if (state[key] !== undefined) slice[key] = state[key];
    });
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(slice));
  } catch {
    // storage unavailable (private mode, quota) — ignore
  }
  return result;
};

const store = configureStore({
  reducer: rootReducer,
  preloadedState: loadPersistedState(),
  // getDefaultMiddleware() already includes redux-thunk.
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(persistState),
  devTools: import.meta.env.DEV
});

// fetch products from json file
store.dispatch(fetchProducts(products));

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </Provider>
);
