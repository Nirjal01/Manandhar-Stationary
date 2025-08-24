import "./slidercard.css";

const SlideCard = ({ title, desc, cover }) => {
  return (
    <div className="slide-card">
      <div className="slide-content">
        <h2>{title}</h2>
        <p>{desc}</p>
      </div>
      <div className="slide-image">
        <img src={cover} alt={title} />
      </div>
    </div>
  );
};

export default SlideCard;
