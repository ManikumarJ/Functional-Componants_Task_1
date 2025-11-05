import React from "react";
import "./Footer.css";

const Footer = ({year, contact_number}) =>{
    return(
        <>
        <footer className="footer">
            <p>{year} Mk Studio CopyRights.</p>
            <p>Contact Number : {contact_number}</p>
        </footer>
          
        </>
    )
};
export default Footer;