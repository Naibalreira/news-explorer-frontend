import "./NotFound.css";
import notFoundIcon from "../../images/not-found.svg";

function NotFound({ title, text }) {
  return (
    <div className="not-found">
      <img className="not-found__icon" src={notFoundIcon} alt="" />
      <h2 className="not-found__title">{title}</h2>
      <p className="not-found__text">{text}</p>
    </div>
  );
}

export default NotFound;
