import React from 'react';
import './index.css';
import { Link } from 'react-router-dom';
import { getUserInfo } from '../../../service/auth.service';

const HeroSection = () => {
    const localAuth = getUserInfo();

    return (
        <section id="hero" className="d-flex align-items-center">
            <div className="container">
                <div>
                    <small>TOTAL HEALTH CARE SOLUTION</small>
                    <h1>Your Most Trusted <br />Health Partner</h1>
                    <small>
                        Caring for You, Always.<br />
                        Providing Compassionate Care and Expertise, Every Step of the Way.
                    </small>
                </div>
                <div className="d-flex justify-content-start gap-2">
                    <Link to="/doctors" className="btn-get-started scrollto">Get Started</Link>

                    {(!localAuth || localAuth?.role === 'patient') && (
                        <Link to="/track-appointment" className="btn-get-started scrollto">Track Appointment</Link>
                    )}
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
