import PropTypes from "prop-types";
import React from "react";
import { Link } from "react-router-dom";
import { CONTACT } from "../../config/contact";

const FooterCopyright = ({ footerLogo, spaceBottomClass }) => {
  return (
    <div className={`copyright ${spaceBottomClass ? spaceBottomClass : ""}`}>
      <div className="footer-logo">
        <Link to={"" + "/"}>
          <img alt="" src={"" + footerLogo} />
        </Link>
      </div>
      <p>
        © 2027{" "}
        <a href={CONTACT.website} rel="noopener noreferrer" target="_blank">
          Stackarif
        </a>
        .<br /> All Rights Reserved
      </p>
    </div>
  );
};

FooterCopyright.propTypes = {
  footerLogo: PropTypes.string,
  spaceBottomClass: PropTypes.string
};

export default FooterCopyright;
