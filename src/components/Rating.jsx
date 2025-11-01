import { useState } from "react";
import styles from "./Rating.module.css";

const Rating = () => {
  const [ratingValue, setRatingValue] = useState(null);
  const ratingList = [
    "https://www.https://www.clipartmax.com/middle/m2i8H7A0A0Z5A0K9_5-star-rating-png",

    "https://www.clipartmax.com/png/small/67-676956_out-of-3-out-of-5-star-rating.png",

    "https://www.clipartmax.com/png/small/73-731815_stars-clipart-2-5-star-rating.png",

    "https://www.clipartmax.com/png/small/297-2970338_rating-2-out-of-5-gold-stars.png",
  ];

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Select rating</h2>
      <img src={ratingList[ratingValue]} alt="rating" className={styles.img} />
      <div className={styles.buttons}>
        <button onClick={() => setRatingValue(0)} className={styles.btn}>
          Отлично
        </button>
        <button onClick={() => setRatingValue(1)} className={styles.btn}>
          Хорошо
        </button>
        <button onClick={() => setRatingValue(2)} className={styles.btn}>
          Приемлемо
        </button>
        <button onClick={() => setRatingValue(3)} className={styles.btn}>
          Плохо
        </button>
      </div>
    </div>
  );
};

export default Rating;
