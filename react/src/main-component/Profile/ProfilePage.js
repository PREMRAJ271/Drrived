import React, { Fragment, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import axios from "axios";
import Header from '../../components/header/Header'
import PageTitle from '../../components/pagetitle/PageTitle'
import Scrollbar from '../../components/scrollbar/scrollbar'
import Footer from '../../components/footer/Footer'
import { Link } from 'react-router-dom'
import profile from '../../images/icons/icon_user.svg'

const ProfilePage = props => {
    const { user_id } = useParams();
    const [ userData, setUserData ] = useState({});
    const [ loading, setLoading ] = useState(true);

    useEffect(() => {
      const fetchProfile = async() => {
        try {
          const res = await axios.get(`${process.env.REACT_APP_URL}/users/${user_id}`, {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          });
          
          setUserData(res.data.data);
        } catch (error) {
          console.error('Failed to load profile:', error);
        } finally {
          setLoading(false);
        }
      };

      fetchProfile();
    }, [user_id]);

    if (loading) return <div className="text-center my-5">Loading profile...</div>;
    if (!userData) return <div className="text-center my-5">Failed to load profile.</div>;
  
return (
    <Fragment>
      <Header />
      <main className='page_content about-page'>
        <PageTitle pageTitle={'Profile'} pagesub={'😍'} pageTop={'Profile'} />

        <section className='profile_section section_space bg-light'>
          <div className='container'>
            <div className='row'>
              <div className='col-lg-3'>
                <div className='profile d-flex flex-column align-items-center'>
                  <Link to={'/profile'} className='mb-4'>
                    <img src={profile} alt='Profile' />
                  </Link>

                  <h4 className='text-white'>{userData.first_name} {userData.last_name}</h4>
                </div>
              </div>

              <div className='col-lg-9'>
                <div className='form-group'>
                  <div className='input-group'>
                    <div className='input-group-text'>
                      <i className='fas fa-user'></i>
                    </div>
                    <input
                      type='text'
                      className='form-control'
                      value={`${userData.first_name} ${userData.last_name}`}
                      readOnly
                    />
                  </div>
                </div>

                <div className='form-group'>
                  <div className='input-group'>
                    <div className='input-group-text'>
                      <i className='fas fa-envelope'></i>
                    </div>
                    <input
                      type='email'
                      className='form-control'
                      value={userData.user_email}
                      readOnly
                    />
                  </div>
                </div>

                <div className='form-group'>
                  <div className='input-group'>
                    <div className='input-group-text'>
                      <i className='fas fa-mobile-alt'></i>
                    </div>
                    <input
                      type='text'
                      className='form-control'
                      value={userData.user_phone}
                      readOnly
                    />
                  </div>
                </div>

                <div className='form-group'>
                  <div className='input-group'>
                    <div className='input-group-text'>
                      <i className='fas fa-map-marker-alt'></i>
                    </div>
                    <input
                      type='text'
                      className='form-control'
                      value={userData.state}
                      readOnly
                    />
                  </div>
                </div>

                <div className='form-group'>
                  <div className='input-group'>
                    <div className='input-group-text'>
                      <i className='fas fa-key'></i>
                    </div>
                    <input
                      type='text'
                      className='form-control'
                      value={userData.pincode}
                      readOnly
                    />
                  </div>
                </div>

                {userData.plan && (
                  <div className='mt-5'>
                    <h4 className='mb-3'>Plans</h4>

                    <div className='row'>
                      <div className='col-lg-6'>
                        <div className='border rounded-3 p-3 d-flex justify-content-between align-items-start flex-wrap bg-white'>
                          <div>
                            <div className='mb-1'>
                              <span className='text-success small me-2'>
                                Current
                              </span>
                              <span className='text-warning small'>
                                Recommended
                              </span>
                            </div>
                            <h6 className='mb-1 fw-bold'>
                              {userData.plan.name}
                            </h6>
                            <p className='mb-1 text-muted'>
                              <strong className='text-dark'>
                                {userData.plan.storage}
                              </strong>{' '}
                              of cloud storage
                            </p>
                            <small className='text-muted'>
                              {userData.plan.daysLeft} Days left for renewal
                            </small>
                          </div>

                          <div className='text-end ms-auto'>
                            <h5 className='mb-0'>₹{userData.plan.price}/-</h5>
                            <small className='text-muted'>
                              {userData.plan.interval}
                            </small>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <Scrollbar />
    </Fragment>
  );
};

export default ProfilePage;