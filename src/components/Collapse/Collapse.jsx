import { useState } from "react";
import "./Collapse.scss";
import arrow from "../../assets/arrow.png";

function Collapse({ title, content }) {
  const [isOpen, setIsOpen] = useState(false);
  const handleClick = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="collapse">
      <button
        className={isOpen ? "collapse-button active" : "collapse-button"}
        onClick={handleClick}
        aria-expanded={isOpen}
      >
        {title}
        <img
          src={arrow}
          className={
            isOpen ? "collapse-button-arrow active" : "collapse-button-arrow"
          }
        />
      </button>
      <div className={isOpen ? "collapse-content show" : "collapse-content"}>
        {Array.isArray(content) ? (
          <ul>
            {content.map((equipment, index) => (
              <li key={index}>{equipment}</li>
            ))}
          </ul>
        ) : (
          <p>{content}</p>
        )}
      </div>
    </div>
  );
}

export default Collapse;
