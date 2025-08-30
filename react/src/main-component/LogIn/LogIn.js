import React, { Fragment, useState } from "react";
import Header from "../../components/header/Header";
// import PageTitle from '../../components/pagetitle/PageTitle'
import Scrollbar from "../../components/scrollbar/scrollbar";
import Footer from "../../components/footer/Footer";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

const LogIn = (props) => {
  const [showPassword, setShowPassword] = useState(false);
  const [user_email, setUser_email] = useState("");
  const [password, setPassword] = useState("");
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const validateForm = () => {
    const errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!user_email.trim()) {
      errors.user_email = "Email must not be empty";
    } else if (!emailRegex.test(user_email)) {
      errors.user_email = "Invalid email format";
    }

    if (!password.trim()) {
      errors.password = "Password must not be empty";
    } else if (password.length < 2) {
      errors.password = "Password must be at least 2 characters";
    }

    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm();

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setIsSubmitting(true);

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_URL}/auth/login`,
        {
          user_email,
          password,
        }
      );

      const user = response.data.data.user_id;

      const token = response.data.token;
      localStorage.setItem("token", token);
      console.log("Token saved:", token);

      setUser_email("");
      setPassword("");
      toast.success("Login Successful");
      navigate(`/profile/${user}`);
    } catch (error) {
      console.log("Error in login", error);

      const toastId = "submit-failed";

      if (!toast.isActive(toastId)) {
        toast.error("Login failed. Please check your credentials.", {
          toastId,
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Fragment>
      <Header />
      <main className="page_content">
        {/* <PageTitle pageTitle={'Login'} pagesub={'In 😍'} pageTop={'Log'} /> */}

        <section className="portfolio_details_section section_space bg-light">
          <div className="container">
            <h1 className="text-center mb-4">Login</h1>
            <form
              className="login"
              action="/addNews"
              method="post"
              encType="multipart/form-data"
              onSubmit={handleSubmit}
            >
              <div className="row">
                <div className="col-md-12">
                  <div className="form-group">
                    <label className="input_title" htmlFor="input_name">
                      Email
                    </label>
                    <input
                      type="text"
                      name="email"
                      className="form-control"
                      value={user_email}
                      onChange={(e) => setUser_email(e.target.value)}
                    />
                    {formErrors.user_email && (
                      <small className="text-danger">
                        {formErrors.user_email}
                      </small>
                    )}
                  </div>
                </div>

                <div className="col-md-12">
                  <div className="form-group">
                    <label className="input_title" htmlFor="input_password">
                      Password
                    </label>
                    <div className="position-relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        className="form-control"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                      <button
                        type="button"
                        onClick={togglePasswordVisibility}
                        className="password-show"
                      >
                        <i
                          className={
                            showPassword
                              ? "fa-regular fa-eye"
                              : "fa-regular fa-eye-slash"
                          }
                        ></i>
                      </button>
                    </div>
                    {formErrors.password && (
                      <small className="text-danger">
                        {formErrors.password}
                      </small>
                    )}
                  </div>
                </div>

                <div className="col-md-12 text-center">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isSubmitting}
                  >
                    <span className="btn_label" data-text="Log in">
                      Log in
                    </span>
                    <span className="btn_icon">
                      <i className="fa-solid fa-arrow-up-right"></i>
                    </span>
                  </button>

                  <p className="text-center mt-3 mb-0 text-white contentP">
                    Don't Have An Account?{" "}
                    <Link className="underline" to="/register">
                      Register
                    </Link>
                  </p>
                  <p className="text-center mt-3 mb-0 text-white contentP">
                    <Link className="underline" to="/ForgotPassword">
                      Forgot Password
                    </Link>
                  </p>
                </div>
              </div>
            </form>
          </div>
        </section>
      </main>
      <ToastContainer position="top-right" autoClose={3000} />
      <Footer />
      <Scrollbar />
    </Fragment>
  );
};

export default LogIn;
