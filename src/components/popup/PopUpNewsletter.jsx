"use client";
import Popup from "reactjs-popup";

const PopUpNewsletter = () => {
  return (
    <section>
      <Popup
        trigger={
          <button
            style={{
              padding: "10px 20px",
              cursor: "pointer",
            }}
          >
            Open Popup
          </button>
        }
        modal
        nested={(close) => (
          <div
            style={{
              padding: "20px",
              textAlign: "center",
              background: "#fff",
              borderRadius: "8px",
            }}
          >
            <h2>Welcome!</h2>
            <p>
              This is a popup created in Next.js
              using reactjs-popup.
            </p>
            <button
              onClick={close}
              style={{
                marginTop: "15px",
                padding: "8px 16px",
                cursor: "pointer",
              }}
            >
              Close
            </button>
          </div>
        )}
      ></Popup>
    </section>
  );
};

export default PopUpNewsletter;
