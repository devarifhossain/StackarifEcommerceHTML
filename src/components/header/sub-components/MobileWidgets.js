import React from "react";
import { CONTACT } from "../../../config/contact";

const MobileWidgets = () => {
  return (
    <div className="offcanvas-widget-area">
      <div className="off-canvas-contact-widget">
        <div className="header-contact-info">
          <ul className="header-contact-info__list">
            <li>
              <i className="fa fa-phone"></i>{" "}
              <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
            </li>
            <li>
              <i className="fa fa-whatsapp"></i>{" "}
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                {CONTACT.whatsappDisplay}
              </a>
            </li>
            <li>
              <i className="fa fa-envelope"></i>{" "}
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </li>
            <li>
              <i className="fa fa-globe"></i>{" "}
              <a
                href={CONTACT.website}
                target="_blank"
                rel="noopener noreferrer"
              >
                {CONTACT.websiteDisplay}
              </a>
            </li>
            <li>
              <i className="fa fa-map-marker"></i>{" "}
              {CONTACT.location} ({CONTACT.locationNote})
            </li>
          </ul>
        </div>
      </div>
      {/*Off Canvas Widget Social Start*/}
      <div className="off-canvas-widget-social">
        <a
          href={CONTACT.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          title="WhatsApp"
        >
          <i className="fa fa-whatsapp"></i>
        </a>
        <a href="//twitter.com" title="Twitter">
          <i className="fa fa-twitter"></i>
        </a>
        <a href="//instagram.com" title="Instagram">
          <i className="fa fa-instagram"></i>
        </a>
        <a href="//facebook.com" title="Facebook">
          <i className="fa fa-facebook"></i>
        </a>
        <a href="//pinterest.com" title="Pinterest">
          <i className="fa fa-pinterest"></i>
        </a>
      </div>
      {/*Off Canvas Widget Social End*/}
    </div>
  );
};

export default MobileWidgets;
