import ImageSlider from "./Components/ImageSlider";
import coding from "./assets/coding.jpg"
import coding1 from "./assets/coding1.jpg"
import coding2 from "./assets/coding2.jpg"
import coding3 from "./assets/coding3.jpg"
import coding4 from "./assets/coding4.jpg"
import coding5 from "./assets/coding5.jpg"

const App = () => {
  const images = [
    coding,
    coding1,
    coding2,
    coding3,
    coding4,
    coding5
  ];

  return (
    <div>
      <h1 style={{ textAlign: "center", margin: "20px 0" }}>
        Coding Image Slider
      </h1>
      <ImageSlider images={images} />
    </div>
  );
};

export default App;
