import React from "react";

function Testimonialcard({ item, index }) {
  return (
    <div>
      <li>
        <div className="slide">
          <div className="user-info">
            <img src={item.img} alt="" />

            <div>
              <h3>{item.head}</h3>
              <span>{item.loc}</span>
            </div>
          </div>
          <p>{item.para}</p>
        </div>
      </li>
    </div>
  );
}

export default Testimonialcard;
