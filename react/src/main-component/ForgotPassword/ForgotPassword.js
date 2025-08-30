import React, { Fragment, useState, useRef } from "react";
import Header from "../../components/header/Header";
// import PageTitle from '../../components/pagetitle/PageTitle'
import Scrollbar from "../../components/scrollbar/scrollbar";
import Footer from "../../components/footer/Footer";
import { Link } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

const ForgotPassword = (props) => {
  const [email, setEmail] = useState("");
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const toastRef = useRef(null);

  const validateForm = () => {
    const errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      errors.email = "Email must not be empty";
    } else if (!emailRegex.test(email)) {
      errors.email = "Invalid email format";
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
      await axios.post(
        `${process.env.REACT_APP_URL}/otp/otp/request/resetLink`,
        {
          email: email,
        }
      );

      setEmail("");
      toast.success("Reset Link sent successfully");
    } catch (error) {
      const errMsg =
        error?.response?.data?.error?.error_message ||
        error?.response?.data?.message ||
        error?.message ||
        "Something went wrong";

      if (!toastRef.current || !toast.isActive(toastRef.current)) {
        toastRef.current = toast.error(errMsg);
      }

      setIsSubmitting(false);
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
            <h1 className="text-center mb-4">Reset Password</h1>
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
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    {formErrors.email && (
                      <small className="text-danger">{formErrors.email}</small>
                    )}
                  </div>
                </div>

                <div className="col-md-12 text-center">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isSubmitting}
                  >
                    <span className="btn_label" data-text="">
                      Send Link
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

export default ForgotPassword;
