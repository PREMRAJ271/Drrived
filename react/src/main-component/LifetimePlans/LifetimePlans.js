import React, { Fragment, useState } from 'react';
import { Link } from 'react-router-dom'
import Header from '../../components/header/Header';
import PageTitle from '../../components/pagetitle/PageTitle'
import Scrollbar from '../../components/scrollbar/scrollbar'
import Footer from '../../components/footer/Footer';
import ModalVideo from 'react-modal-video'
import CtaSection from '../../components/CtaSection/CtaSection';
import PartnerSection from '../../components/PartnerSection';

const LifetimePlans = (props) => {

    const [isOpen, setOpen] = useState(false)

    return (
        <Fragment>
            <Header />
            <main className="page_content plans-page">
                <PageTitle pageTitle={'Lifetime Plans'} pagesub={'Plans 😍'} pageTop={'Our'} />
                <section className="pricing_section section_space pb-0 bg-light">
                    <div className="container">
                        <div className="heading_block text-center">
                            <div className="heading_focus_text mb-2">
                                Our
                                <span className="badge bg-secondary text-white">Plans 😍</span>
                            </div>
                            <h2 className="heading_text mb-0">
                                Best Lifetime Plans
                            </h2>
                        </div>
                        <div className="pricing_toggle_btn text-center">
                            <button type="button">
                                <span>Billed Once</span>
                            </button>
                        </div>
                        <div className="row justify-content-center box_border">
                            <div className="col-lg-6">
                                <div className='pricing_block'>
                                    <div className="table_head">
                                        <div className="pricing_price_value bg-primary-subtle text-primary">
                                            <span>
                                                 ₹29999
                                            </span>
                                        </div>
                                        <div className="pricing_block_title">
                                            <h3 className="pricing_package_title">Lite (1 TB)</h3>
                                            <p className="pricing_package_description mb-0">
                                                Centralise your data on Cloud
                                            </p>
                                        </div>
                                    </div>
                                    <ul className="icon_list unordered_list_block">
                                        <li>
                                            <span className="icon_list_icon">
                                                <i className="fa-regular fa-circle-check"></i>
                                            </span>
                                            <span className="icon_list_text">
                                                1 TB of storage for photos, files, etc.
                                            </span>
                                        </li>
                                    </ul>
                                    <Link to="/contact" className="btn btn-light">
                                        <span className="btn_label" data-text="Order Now">Order Now</span>
                                        <span className="btn_icon">
                                            <i className="fa-solid fa-arrow-up-right"></i>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className='pricing_block'>
                                    {/* <div className="best_plan ">
                                        <img src={offerBanner} alt="Best Offer" />
                                    </div> */}
                                    <div className="table_head">
                                        <div className="pricing_price_value bg-primary-subtle text-primary">
                                            <span>
                                               ₹49999
                                            </span>
                                        </div>
                                        <div className="pricing_block_title">
                                            <h3 className="pricing_package_title">Basic (2 TB)</h3>
                                            <p className="pricing_package_description mb-0">
                                                Centralise your data on Cloud
                                            </p>
                                        </div>
                                    </div>
                                    <ul className="icon_list unordered_list_block">
                                        <li>
                                            <span className="icon_list_icon">
                                                <i className="fa-regular fa-circle-check"></i>
                                            </span>
                                            <span className="icon_list_text">
                                                2 TB of storage for photos, files, etc.
                                            </span>
                                        </li>
                                    </ul>
                                    <a className="btn btn-light" href="/contact">
                                        <span className="btn_label" data-text="Order Now">Order Now</span>
                                        <span className="btn_icon">
                                            <i className="fa-solid fa-arrow-up-right"></i>
                                        </span>
                                    </a>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className='pricing_block'>
                                    <div className="table_head">
                                        <div className="pricing_price_value bg-primary-subtle text-primary">
                                            <span>
                                               ₹129999 
                                            </span>
                                        </div>
                                        <div className="pricing_block_title">
                                            <h3 className="pricing_package_title">Standard (5 TB)</h3>
                                            <p className="pricing_package_description mb-0">
                                                Centralise your data on Cloud
                                            </p>
                                        </div>
                                    </div>
                                    <ul className="icon_list unordered_list_block">
                                        <li>
                                            <span className="icon_list_icon">
                                                <i className="fa-regular fa-circle-check"></i>
                                            </span>
                                            <span className="icon_list_text">
                                                5 TB of storage for photos, files, etc.
                                            </span>
                                        </li>
                                    </ul>
                                    <a className="btn btn-light" href="/contact">
                                        <span className="btn_label" data-text="Order Now">Order Now</span>
                                        <span className="btn_icon">
                                            <i className="fa-solid fa-arrow-up-right"></i>
                                        </span>
                                    </a>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className='pricing_block'>
                                    <div className="table_head">
                                        <div className="pricing_price_value bg-primary-subtle text-primary">
                                            <span>
                                                ₹249999
                                            </span>
                                        </div>
                                        <div className="pricing_block_title">
                                            <h3 className="pricing_package_title">Premium (10 TB)</h3>
                                            <p className="pricing_package_description mb-0">
                                                Centralise your data on Cloud
                                            </p>
                                        </div>
                                    </div>
                                    <ul className="icon_list unordered_list_block">
                                        <li>
                                            <span className="icon_list_icon">
                                                <i className="fa-regular fa-circle-check"></i>
                                            </span>
                                            <span className="icon_list_text">
                                                10 TB of storage for photos, files, etc.
                                            </span>
                                        </li>
                                    </ul>
                                    <a className="btn btn-light" href="/contact">
                                        <span className="btn_label" data-text="Order Now">Order Now</span>
                                        <span className="btn_icon">
                                            <i className="fa-solid fa-arrow-up-right"></i>
                                        </span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <div className="client_logo_section section_space bg-light">
                    <div className="container">
                        <div className="heading_block text-center">
                            <div className="heading_focus_text mb-0">
                                <span className="badge bg-secondary text-white">Brand We</span>
                                Work With 🎉
                            </div>
                        </div>
                        <PartnerSection/>
                    </div>
                </div>
            </main>
            <CtaSection />
            <Footer />
            <Scrollbar />
            <ModalVideo channel='youtube' autoplay isOpen={isOpen} videoId="7e90gBu4pas" onClose={() => setOpen(false)} />
        </Fragment>
    )
};
export default LifetimePlans;
