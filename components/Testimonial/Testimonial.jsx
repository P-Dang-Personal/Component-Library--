import React from "react";
import { FaQuoteLeft } from "react-icons/fa";
import Logo from '../../icons/Logo.png'
export default function Testimonial({ image, text, name, role }) {
  return (
    <>
      {image ? (
        <div className="testimonial-container">
          <div className="testimonial-image-section">
            <img className="testimonial-image" src={image} alt={name} />
          </div>
          <div className="testimonial-content">
            <FaQuoteLeft className="testimonial-icon" />
            <p className="testimonial-quote">{text}</p>
            <p className="testimonial-name">{name}</p>
            <p className="testimonial-role">{role}</p>
          </div>
        </div>
      ) : 
      <div className="testimonial-container-no-img">
        <img className="testimonial-default-img" src={Logo} alt="default-logo"/>
            <p className="testimonial-quote">{text}</p>
            <p className="testimonial-name">{name}</p>
            <p className="testimonial-role">{role}</p>
        </div>
        }
    </>
  );
}
