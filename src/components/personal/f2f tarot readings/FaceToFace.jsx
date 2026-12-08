import FaceToFaceOptions from "./FaceToFaceOptions";
import FaceToFacecPractical from "./FaceToFacePractical";

const FaceToFace = () => {
  return (
    <section className="face-to-face-section">
      <h2>Face-to-face tarot readings</h2>
      <FaceToFaceOptions />
      <h2 className="practical-title">
        The Practical Stuff
      </h2>
      <FaceToFacecPractical />
    </section>
  );
};

export default FaceToFace;
