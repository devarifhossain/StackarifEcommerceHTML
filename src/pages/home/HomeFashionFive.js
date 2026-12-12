import React, { Fragment } from "react";
import MetaTags from "react-meta-tags";
import LayoutSix from "../../layouts/LayoutSix";
import TabProductSeven from "../../wrappers/product/TabProductSeven";
import Newsletter from "../../wrappers/newsletter/Newsletter";
import BannerTen from "../../wrappers/banner/BannerTen";
import HeroSliderThirteen from "../../wrappers/hero-slider/HeroSliderThirteen";

const HomeFashionFive = () => {
  return (
    <Fragment>
      <MetaTags>
        <title>StackarifEcommerceHTML | Fashion Home</title>
        <meta
          name="description"
          content="Fashion home of StackarifEcommerceHTML."
        />
      </MetaTags>
      <LayoutSix>
        {/* hero slider */}
        <HeroSliderThirteen />
        {/* banner */}
        <BannerTen spaceTopClass="pt-10" spaceBottomClass="pb-85" />
        {/* tab product */}
        <TabProductSeven
          spaceBottomClass="pb-100"
          category="accessories"
          containerClass="container-fluid"
          extraClass="hm4-section-padding"
        />
        {/* newsletter */}
        <Newsletter
          spaceBottomClass="pb-100"
          spaceLeftClass="ps-30"
          spaceRightClass="pe-30"
        />
      </LayoutSix>
    </Fragment>
  );
};

export default HomeFashionFive;
