import React from 'react'
import ContactForm from '../ContactFrom/ContactForm'
import icon1 from '../../images/icons/icon_map_mark_2.svg'
// import icon2 from '../../images/icons/icon_calling_2.svg'
import icon3 from '../../images/icons/icon_mail_3.svg'
// import icon4 from '../../images/icons/icon_calendar_2.svg'


const ContactSection = (props) => {
    return (
        <section className="contact_section section_space bg-light">
            <div className="container">
                <div className="contact_info_box row justify-content-center">
                    <div className="col-lg-6 col-md-6">
                        <div className="iconbox_block text-center">
                            <div className="iconbox_icon">
                                <img src={icon1} alt="Map Mark SVG Icon" />
                            </div>
                            <div className="iconbox_content">
                                <h3 className="iconbox_title">Location</h3>
                                <p className="mb-3" style={{maxWidth: '450px', margin: 'auto'}}>
                                <span className='d-block w-100 fw-bold' style={{ color: '#ea5b19'}}>Punjab</span>
                                B-70, Industrial Area, Phase 7, Sahibzada Ajit Singh Nagar (Mohali), Punjab 160055
                                </p>
                                <p className="mb-3">
                                <span className='d-block w-100 fw-bold' style={{ color: '#ea5b19'}}>Delhi NCR (National Capital Region)</span>
                                A -24, 3rd Floor, Sector-63, NOIDA, Uttar Pradesh 201301
                                </p>
                                <p className="mb-0">
                                <span className='d-block w-100 fw-bold' style={{ color: '#ea5b19'}}>Maharashtra</span>
                                Office No. 211, Shalimar Morya Park, 1079, New Link Rd, Adarsh Nagar, Jogeshwari West, Mumbai, Maharashtra 400102
                                </p>
                            </div>
                        </div>
                    </div>
                    {/* <div className="col-lg-3 col-md-6 col-sm-6">
                        <div className="iconbox_block text-center">
                            <div className="iconbox_icon">
                                <img src={icon2} alt="Calling SVG Icon" />
                            </div>
                            <div className="iconbox_content">
                                <h3 className="iconbox_title">Contact</h3>
                                <p className="mb-0">+88(0) 555-0108</p>
                                <div className="mb-0">+88(0) 555-01117</div>
                            </div>
                        </div>
                    </div> */}
                    <div className="col-lg-6 col-md-6">
                        <div className="iconbox_block text-center">
                            <div className="iconbox_icon">
                                <img src={icon3} alt="User Check SVG Icon" />
                            </div>
                            <div className="iconbox_content">
                                <h3 className="iconbox_title">Email Adresses</h3>
                                <p className="mb-3">contact@drrived.com</p>
                                <p className="mb-0">support@drrived.com</p>
                            </div>
                        </div>
                    </div>
                    {/* <div className="col-lg-3 col-md-6 col-sm-6">
                        <div className="iconbox_block text-center">
                            <div className="iconbox_icon">
                                <img src={icon4} alt="Calendar SVG Icon" />
                            </div>
                            <div className="iconbox_content">
                                <h3 className="iconbox_title">Visit Between</h3>
                                <p className="mb-0">Mon - Sat: 8.00-5.00</p>
                                <p className="mb-0">Sunday: Closed</p>
                            </div>
                        </div>
                    </div> */}
                </div>
                <div className="section_space pb-0">
                    <div className="row justify-content-lg-between">
                        <div className="col-lg-7 position-relative">
                            <div className="contact_form mb-0">
                                <h3 className="details_item_info_title mb-1">Send Us A Message</h3>
                                <p className="mb-5">
                                    Give us chance to serve and bring magic to your brand.
                                </p>
                                <ContactForm />
                            </div>
                        </div>
                        <div className="col-lg-5">
                            <div className="gmap_canvas ps-lg-5">
                                <iframe title='map' src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.1786677076566!2d76.6942243!3d30.7133772!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fef7c84a67d9b%3A0x63c9dfc289865143!2sMy%20Cloud%20CAM!5e0!3m2!1sen!2sin!4v1705578556936!5m2!1sen!2sin"></iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ContactSection;