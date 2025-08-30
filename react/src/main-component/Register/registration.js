import React, { Fragment, useState } from "react";
import Header from "../../components/header/Header";
// import PageTitle from '../../components/pagetitle/PageTitle'
import Scrollbar from "../../components/scrollbar/scrollbar";
import Footer from "../../components/footer/Footer";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import PersonalInfo from './personalInfo';
import EmailVerification from './emailVerification';
import PhoneVerification from './phoneVerification';
import Password from './password';
import LastStep from './lastStep';

const Registration = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
  Fname: "",
  Lname: "",
  phone: "",
  email: "",
  emailOtp: "",
  phoneOtp: "",
  address: "",
  pincode: "",
  state: "",
  countryName: "",
  password: "",          
  confirmPassword: ""    
});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const renderProgress = () => (
    <ul id="regStepsDesign"> 
      <li className={step >= 1 ? "active" : ""}>Personal Info</li>
      <li className={step >= 2 ? "active" : ""}>Email Verification</li>
      <li className={step >= 3 ? "active" : ""}>Mobile Verification</li>
      <li className={step >= 4 ? "active" : ""}>Set Password</li>
      <li className={step === 5 ? "active" : ""}>The last step</li>
    </ul>
  );

  const renderStep = () => {
    switch (step) {
      case 1:
        return <PersonalInfo formData={formData} handleChange={handleChange} nextStep={nextStep} />;
      case 2:
        return <EmailVerification formData={formData} handleChange={handleChange} nextStep={nextStep} prevStep={prevStep} />;
      case 3:
        return <PhoneVerification formData={formData} handleChange={handleChange} nextStep={nextStep} prevStep={prevStep} />;
      case 4:
        return <Password formData={formData} handleChange={handleChange} nextStep={nextStep} prevStep={prevStep} />;
      case 5:
        return <LastStep formData={formData} handleChange={handleChange} prevStep={prevStep} />;
      default:
        return null;
    }
  };

  return (
    <Fragment>
          <Header />
    <main className="page_content">
      <section className="reg-multi-form portfolio_details_section section_space bg-light">
        <div className="container">
          <form id="msform" onSubmit={handleSubmit}>
            <h1 className="text-center mb-4">Register</h1>
            {renderProgress()}
            {renderStep()}
          </form>
        </div>
      </section>
    </main>
    <Footer />
      <Scrollbar />
    </Fragment>
  );
};

export default Registration;



