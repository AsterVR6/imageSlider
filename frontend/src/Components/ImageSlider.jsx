import { useState, useEffect } from "react";
import "./ImageSlider.css";

const ImageSlider = ({ images }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    useEffect(() => {
        const interval = setInterval(nextSlide, 4000);
        return () => clearInterval(interval);
    }, [images.length]);

    return (
        <div className="slider-container">
            <div
                className="slides-wrapper"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
                {images.map((img, index) => (
                    <img key={index} src={img} alt={`slide-${index}`} className="slide" />
                ))}
            </div>

            <button onClick={prevSlide} className="arrow left-arrow">
                ←
            </button>

            <button onClick={nextSlide} className="arrow right-arrow">
                →
            </button>

            <div className="dots">
                {images.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`dot ${currentIndex === index ? "active" : ""}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default ImageSlider;
