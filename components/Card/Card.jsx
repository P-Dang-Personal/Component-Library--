import React from "react";

export default function Card({ icon, title, text }) {
  console.log(icon);
  return (
    <div className="card">
      <div className="card-container">
        <div className="card-icon">{icon}</div>
        <div className="card-content-container">
          <h3 className="card-title">{title}</h3>
          <p className="card-description">{text}</p>
        </div>
      </div>
    </div>
  );
}
