import React from "react";
import { Link } from "react-router-dom";
import styles from "../styleComponent/tourCard.module.css";

const TourCard = ({ link, image, alt, title, description, price, duration, onUpdate, onDelete }) => {
  return (
    <div className={styles.tourCardWrapper}>
      <Link to={link} className={styles.tourCard} style={{ textDecoration: "none" }}>
        <img src={image} alt={alt} className={styles.tourImg} />
        <div className={styles.cardContent}>
          <h3>{title}</h3>
          <p>{description}</p>
          <div className={styles.cardInfo}>
            <span>{price}</span>
            <span>{duration}</span>
          </div>
        </div>
      </Link>

      {(onUpdate || onDelete) && (
        <div className={styles.cardActions}>
          {onUpdate && (
            <button className={styles.updateBtn} onClick={onUpdate}>
              Update
            </button>
          )}
          {onDelete && (
            <button className={styles.deleteBtn} onClick={onDelete}>
              Delete
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default TourCard;
