import { useState } from "react";
import "./Collapse.scss";
import arrow from "../../assets/arrow.png";

function Collapse({ title, children }) {
  const [isOpen, setIsOpen] = useState(false);


  return (
    <div className="collapse">
      <button
        className={isOpen ? "collapse-button active" : "collapse-button"}
        onClick={() => isOpen ? setIsOpen(false) : setIsOpen(true)}
        aria-expanded={isOpen}
      >
        {title}
        <img
          src={arrow}
          className={
            isOpen ? "collapse-button-arrow active" : "collapse-button-arrow"
          }
          alt="flèche pour montrer ou masquer le contenu"
        />
      </button>
      
      <div className={isOpen ? "collapse-content show" : "collapse-content"}>
        {children}
      </div>
    </div>
  );
}

export default Collapse;



    //   <div className={isOpen ? "collapse-content show" : "collapse-content"}>
    //     {Array.isArray(content) ? (
    //       <ul>
    //         {content.map((equipment, id) => (
    //           <li key={id}>{equipment}</li>
    //         ))}
    //       </ul>
    //     ) : (
    //       <p>{content}</p>
    //     )}
    //   </div>
    // </div>