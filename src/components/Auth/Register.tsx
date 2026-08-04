import { Link } from "react-router-dom";
import "./Register.css";

function Register() {
  return (
    <section className="register">
      <div className="register-container">
        <h2>Create Account</h2>
        <p>Register to start shopping at GreenGarden.</p>

        <form className="register-form">
          <input type="text" placeholder="Full name" />

          <input type="email" placeholder="Email" />

          <input type="password" placeholder="Password" />

          <input type="password" placeholder="Confirm password" />

          <button type="submit">Register</button>
          <div className="auth-footer">
            <p>
              Already have an account? <Link to="/login">Login</Link>
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}

export default Register;
