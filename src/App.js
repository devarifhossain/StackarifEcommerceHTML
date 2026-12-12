import PropTypes from "prop-types";
import React, { useEffect, Suspense, lazy } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  useParams
} from "react-router-dom";
import ScrollToTop from "./helpers/scroll-top";
import { ToastProvider } from "react-toast-notifications";
import { multilanguage, loadLanguages } from "redux-multilanguage";
import { connect } from "react-redux";
import { BreadcrumbsProvider } from "react-breadcrumbs-dynamic";
import english from "./translations/english.json";
import french from "./translations/french.json";
import germany from "./translations/germany.json";

// home pages
const HomeFashion = lazy(() => import("./pages/home/HomeFashion"));
const HomeFashionTwo = lazy(() => import("./pages/home/HomeFashionTwo"));
const HomeFashionThree = lazy(() => import("./pages/home/HomeFashionThree"));
const HomeFashionFour = lazy(() => import("./pages/home/HomeFashionFour"));
const HomeFashionFive = lazy(() => import("./pages/home/HomeFashionFive"));
const HomeFashionSix = lazy(() => import("./pages/home/HomeFashionSix"));
const HomeFashionSeven = lazy(() => import("./pages/home/HomeFashionSeven"));
const HomeKidsFashion = lazy(() => import("./pages/home/HomeKidsFashion"));
const HomeCosmetics = lazy(() => import("./pages/home/HomeCosmetics"));
const HomeFurniture = lazy(() => import("./pages/home/HomeFurniture"));
const HomeFurnitureTwo = lazy(() => import("./pages/home/HomeFurnitureTwo"));
const HomeFurnitureThree = lazy(() =>
  import("./pages/home/HomeFurnitureThree")
);
const HomeElectronics = lazy(() => import("./pages/home/HomeElectronics"));
const HomeElectronicsTwo = lazy(() =>
  import("./pages/home/HomeElectronicsTwo")
);
const HomeBookStore = lazy(() => import("./pages/home/HomeBookStore"));
const HomePlants = lazy(() => import("./pages/home/HomePlants"));
const HomeFlowerShop = lazy(() => import("./pages/home/HomeFlowerShop"));
const HomeOrganicFood = lazy(() => import("./pages/home/HomeOrganicFood"));
const HomeOrganicFoodTwo = lazy(() =>
  import("./pages/home/HomeOrganicFoodTwo")
);
const HomeOnepageScroll = lazy(() => import("./pages/home/HomeOnepageScroll"));
const HomeGridBanner = lazy(() => import("./pages/home/HomeGridBanner"));
const HomeAutoParts = lazy(() => import("./pages/home/HomeAutoParts"));
const HomeCakeShop = lazy(() => import("./pages/home/HomeCakeShop"));
const HomeHandmade = lazy(() => import("./pages/home/HomeHandmade"));
const HomePetFood = lazy(() => import("./pages/home/HomePetFood"));

// shop pages
const ShopGridStandard = lazy(() => import("./pages/shop/ShopGridStandard"));
const ShopGridFilter = lazy(() => import("./pages/shop/ShopGridFilter"));
const ShopGridTwoColumn = lazy(() => import("./pages/shop/ShopGridTwoColumn"));
const ShopGridNoSidebar = lazy(() => import("./pages/shop/ShopGridNoSidebar"));
const ShopGridFullWidth = lazy(() => import("./pages/shop/ShopGridFullWidth"));
const ShopGridRightSidebar = lazy(() =>
  import("./pages/shop/ShopGridRightSidebar")
);
const ShopListStandard = lazy(() => import("./pages/shop/ShopListStandard"));
const ShopListFullWidth = lazy(() => import("./pages/shop/ShopListFullWidth"));
const ShopListTwoColumn = lazy(() => import("./pages/shop/ShopListTwoColumn"));

// product pages
const Product = lazy(() => import("./pages/shop-product/Product"));
const ProductTabLeft = lazy(() =>
  import("./pages/shop-product/ProductTabLeft")
);
const ProductTabRight = lazy(() =>
  import("./pages/shop-product/ProductTabRight")
);
const ProductSticky = lazy(() => import("./pages/shop-product/ProductSticky"));
const ProductSlider = lazy(() => import("./pages/shop-product/ProductSlider"));
const ProductFixedImage = lazy(() =>
  import("./pages/shop-product/ProductFixedImage")
);

// blog pages
const BlogStandard = lazy(() => import("./pages/blog/BlogStandard"));
const BlogNoSidebar = lazy(() => import("./pages/blog/BlogNoSidebar"));
const BlogRightSidebar = lazy(() => import("./pages/blog/BlogRightSidebar"));
const BlogDetailsStandard = lazy(() =>
  import("./pages/blog/BlogDetailsStandard")
);

// other pages
const About = lazy(() => import("./pages/other/About"));
const Contact = lazy(() => import("./pages/other/Contact"));
const MyAccount = lazy(() => import("./pages/other/MyAccount"));
const LoginRegister = lazy(() => import("./pages/other/LoginRegister"));

const Cart = lazy(() => import("./pages/other/Cart"));
const Wishlist = lazy(() => import("./pages/other/Wishlist"));
const Compare = lazy(() => import("./pages/other/Compare"));
const Checkout = lazy(() => import("./pages/other/Checkout"));

const NotFound = lazy(() => import("./pages/other/NotFound"));

// Pages written for react-router v5 expect `location` / `match` props.
// React Router v7 no longer injects them, so supply them here.
const RoutePage = ({ component: Comp }) => {
  const params = useParams();
  const location = useLocation();
  return <Comp key={params.id} location={location} match={{ params }} />;
};

const App = props => {
  useEffect(() => {
    props.dispatch(
      loadLanguages({
        languages: {
          en: english,
          fn: french,
          de: germany
        }
      })
    );
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <ToastProvider placement="bottom-left">
      <BreadcrumbsProvider>
        <Router>
          <ScrollToTop>
            <Suspense
              fallback={
                <div className="stackarif-preloader-wrapper">
                  <div className="stackarif-preloader">
                    <span></span>
                    <span></span>
                  </div>
                </div>
              }
            >
              <Routes>
                <Route path="/" element={<RoutePage component={HomeFashion} />} />
                <Route path="/home-fashion" element={<RoutePage component={HomeFashion} />} />
                <Route path="/home-fashion-two" element={<RoutePage component={HomeFashionTwo} />} />
                <Route path="/home-fashion-three" element={<RoutePage component={HomeFashionThree} />} />
                <Route path="/home-fashion-four" element={<RoutePage component={HomeFashionFour} />} />
                <Route path="/home-fashion-five" element={<RoutePage component={HomeFashionFive} />} />
                <Route path="/home-fashion-six" element={<RoutePage component={HomeFashionSix} />} />
                <Route path="/home-fashion-seven" element={<RoutePage component={HomeFashionSeven} />} />
                <Route path="/home-kids-fashion" element={<RoutePage component={HomeKidsFashion} />} />
                <Route path="/home-cosmetics" element={<RoutePage component={HomeCosmetics} />} />
                <Route path="/home-furniture" element={<RoutePage component={HomeFurniture} />} />
                <Route path="/home-furniture-two" element={<RoutePage component={HomeFurnitureTwo} />} />
                <Route path="/home-furniture-three" element={<RoutePage component={HomeFurnitureThree} />} />
                <Route path="/home-electronics" element={<RoutePage component={HomeElectronics} />} />
                <Route path="/home-electronics-two" element={<RoutePage component={HomeElectronicsTwo} />} />
                <Route path="/home-book-store" element={<RoutePage component={HomeBookStore} />} />
                <Route path="/home-plants" element={<RoutePage component={HomePlants} />} />
                <Route path="/home-flower-shop" element={<RoutePage component={HomeFlowerShop} />} />
                <Route path="/home-organic-food" element={<RoutePage component={HomeOrganicFood} />} />
                <Route path="/home-organic-food-two" element={<RoutePage component={HomeOrganicFoodTwo} />} />
                <Route path="/home-onepage-scroll" element={<RoutePage component={HomeOnepageScroll} />} />
                <Route path="/home-grid-banner" element={<RoutePage component={HomeGridBanner} />} />
                <Route path="/home-auto-parts" element={<RoutePage component={HomeAutoParts} />} />
                <Route path="/home-cake-shop" element={<RoutePage component={HomeCakeShop} />} />
                <Route path="/home-handmade" element={<RoutePage component={HomeHandmade} />} />
                <Route path="/home-pet-food" element={<RoutePage component={HomePetFood} />} />
                <Route path="/shop-grid-standard" element={<RoutePage component={ShopGridStandard} />} />
                <Route path="/shop-grid-filter" element={<RoutePage component={ShopGridFilter} />} />
                <Route path="/shop-grid-two-column" element={<RoutePage component={ShopGridTwoColumn} />} />
                <Route path="/shop-grid-no-sidebar" element={<RoutePage component={ShopGridNoSidebar} />} />
                <Route path="/shop-grid-full-width" element={<RoutePage component={ShopGridFullWidth} />} />
                <Route path="/shop-grid-right-sidebar" element={<RoutePage component={ShopGridRightSidebar} />} />
                <Route path="/shop-list-standard" element={<RoutePage component={ShopListStandard} />} />
                <Route path="/shop-list-full-width" element={<RoutePage component={ShopListFullWidth} />} />
                <Route path="/shop-list-two-column" element={<RoutePage component={ShopListTwoColumn} />} />
                <Route path="/product/:id" element={<RoutePage component={Product} />} />
                <Route path="/product-tab-left/:id" element={<RoutePage component={ProductTabLeft} />} />
                <Route path="/product-tab-right/:id" element={<RoutePage component={ProductTabRight} />} />
                <Route path="/product-sticky/:id" element={<RoutePage component={ProductSticky} />} />
                <Route path="/product-slider/:id" element={<RoutePage component={ProductSlider} />} />
                <Route path="/product-fixed-image/:id" element={<RoutePage component={ProductFixedImage} />} />
                <Route path="/blog-standard" element={<RoutePage component={BlogStandard} />} />
                <Route path="/blog-no-sidebar" element={<RoutePage component={BlogNoSidebar} />} />
                <Route path="/blog-right-sidebar" element={<RoutePage component={BlogRightSidebar} />} />
                <Route path="/blog-details-standard" element={<RoutePage component={BlogDetailsStandard} />} />
                <Route path="/about" element={<RoutePage component={About} />} />
                <Route path="/contact" element={<RoutePage component={Contact} />} />
                <Route path="/my-account" element={<RoutePage component={MyAccount} />} />
                <Route path="/login-register" element={<RoutePage component={LoginRegister} />} />
                <Route path="/cart" element={<RoutePage component={Cart} />} />
                <Route path="/wishlist" element={<RoutePage component={Wishlist} />} />
                <Route path="/compare" element={<RoutePage component={Compare} />} />
                <Route path="/checkout" element={<RoutePage component={Checkout} />} />
                <Route path="/not-found" element={<RoutePage component={NotFound} />} />
                <Route path="*" element={<RoutePage component={NotFound} />} />
              </Routes>
            </Suspense>
          </ScrollToTop>
        </Router>
      </BreadcrumbsProvider>
    </ToastProvider>
  );
};

App.propTypes = {
  dispatch: PropTypes.func
};

export default connect()(multilanguage(App));
