import React, { useEffect, useRef } from "react";
import SwiperCore from "swiper";
import * as SwiperModules from "swiper/modules";

// Drop-in replacement for `react-id-swiper` (Swiper 5 era), built on the
// modern Swiper core. Accepts the old params object:
// { effect, loop, speed, autoplay, navigation, pagination, breakpoints,
//   slidesPerView, spaceBetween, centeredSlides, freeMode, direction,
//   slideToClickedSlide, getSwiper, renderPrevButton, renderNextButton, ... }
const EFFECT_MODULES = {
  fade: "EffectFade",
  cube: "EffectCube",
  coverflow: "EffectCoverflow",
  flip: "EffectFlip"
};

export default function Swiper({
  children,
  getSwiper,
  renderPrevButton,
  renderNextButton,
  className,
  ...params
}) {
  const elRef = useRef(null);
  const instanceRef = useRef(null);
  const slideCount = React.Children.count(children);

  // Strip Swiper 5-only options that no longer exist.
  const {
    watchSlidesVisibility,
    watchSlidesProgress,
    loopedSlides,
    touchRatio,
    ...options
  } = params;

  useEffect(() => {
    if (!elRef.current) return;
    const modules = [];
    const add = name => {
      if (SwiperModules[name] && !modules.includes(SwiperModules[name])) {
        modules.push(SwiperModules[name]);
      }
    };
    if (options.navigation) add("Navigation");
    if (options.pagination) add("Pagination");
    if (options.autoplay) add("Autoplay");
    if (options.freeMode) add("FreeMode");
    if (options.controller) add("Controller");
    if (options.thumbs) add("Thumbs");
    if (options.effect && EFFECT_MODULES[options.effect]) {
      add(EFFECT_MODULES[options.effect]);
    }
    if (Array.isArray(options.modules)) modules.push(...options.modules);

    const swiper = new SwiperCore(elRef.current, {
      ...options,
      modules,
      observer: true,
      observeParents: true
    });
    instanceRef.current = swiper;
    if (getSwiper) getSwiper(swiper);
    return () => {
      swiper.destroy(true, true);
      instanceRef.current = null;
      if (getSwiper) getSwiper(null);
    };
    // Initialise once on mount (params are static per slider).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep slides in sync when the number of slides changes (e.g. tabs).
  useEffect(() => {
    if (instanceRef.current) instanceRef.current.update();
  }, [slideCount]);

  const slides = React.Children.map(children, (child, i) => {
    if (!React.isValidElement(child)) {
      return (
        <div className="swiper-slide" key={i}>
          {child}
        </div>
      );
    }
    const cls = `${child.props.className || ""} ${child.props.sliderClassName || ""}`;
    // Component already renders its own `.swiper-slide` root.
    if (/(^|\s)swiper-slide(\s|$)/.test(cls)) {
      return React.cloneElement(child, { key: i });
    }
    return (
      <div className="swiper-slide" key={i}>
        {child}
      </div>
    );
  });

  return (
    <div
      ref={elRef}
      className={`swiper ${className || ""}`.trim()}
    >
      <div className="swiper-wrapper">{slides}</div>
      {renderPrevButton ? renderPrevButton() : null}
      {renderNextButton ? renderNextButton() : null}
    </div>
  );
}
