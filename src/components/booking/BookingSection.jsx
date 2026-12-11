import BookingCalendar from "./BookingCalendar";
import BookingInformation from "./BookingInformation";

const BookingSection = () => {
  return (
    <section className="booking-section">
      <BookingInformation />
      <BookingCalendar />
    </section>
  );
};

export default BookingSection;
