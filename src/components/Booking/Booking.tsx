import { useForm } from "react-hook-form";
import "./Booking.css";

type BookingFormData = {
  name: string;
  email: string;
  phone: string;
  date: string;
  message: string;
};

function Booking() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<BookingFormData>();

  const onSubmit = (data: BookingFormData) => {
    console.log(data);

    alert("Booking request sent successfully!");

    reset();
  };

  return (
    <section className="booking">
      <div className="container">
        <h2>Book a Plant Consultation</h2>

        <p className="booking-subtitle">
          Schedule a consultation with our plant experts and find the perfect
          plants for your home.
        </p>

        <form className="booking-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label>Name</label>

            <input
              type="text"
              placeholder="Enter your name"
              {...register("name", {
                required: "Name is required",
                minLength: {
                  value: 2,
                  message: "Name must contain at least 2 characters",
                },
              })}
            />

            {errors.name && (
              <span className="error">{errors.name.message}</span>
            )}
          </div>

          <div className="form-group">
            <label>Email</label>

            <input
              type="email"
              placeholder="Enter your email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Please enter a valid email",
                },
              })}
            />

            {errors.email && (
              <span className="error">{errors.email.message}</span>
            )}
          </div>
          <div className="form-group">
            <label>Phone</label>

            <input
              type="tel"
              placeholder="Enter your phone number"
              {...register("phone", {
                required: "Phone is required",
                minLength: {
                  value: 8,
                  message: "Phone must contain at least 8 characters",
                },
              })}
            />

            {errors.phone && (
              <span className="error">{errors.phone.message}</span>
            )}
          </div>

          <div className="form-group">
            <label>Preferred Date</label>

            <input
              type="date"
              {...register("date", {
                required: "Please select a date",
              })}
            />

            {errors.date && (
              <span className="error">{errors.date.message}</span>
            )}
          </div>

          <div className="form-group">
            <label>Message</label>

            <textarea
              rows={5}
              placeholder="Tell us about your plants..."
              {...register("message", {
                required: "Message is required",
                minLength: {
                  value: 10,
                  message: "Message must contain at least 10 characters",
                },
              })}
            />

            {errors.message && (
              <span className="error">{errors.message.message}</span>
            )}
          </div>

          <button className="booking-btn" type="submit">
            Book Now
          </button>
        </form>
      </div>
    </section>
  );
}

export default Booking;
