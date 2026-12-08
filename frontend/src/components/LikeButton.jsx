import { useState } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import styles from "./LikeButton.module.css";

function LikeButton() {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setIsLiked((prev) => !prev)}
      aria-label={isLiked ? "Descurtir" : "Curtir"}
      className={`${styles.likeBtn} ${isLiked ? styles.liked : ""}`}
    >
      {isLiked ? <FaHeart /> : <FaRegHeart />}
    </button>
  );
}

export default LikeButton;
