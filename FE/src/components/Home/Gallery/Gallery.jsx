import React from 'react';
import img2 from '../../../images/features/services/img1.jpeg';
import img3 from '../../../images/features/services/img3.png';
import img4 from '../../../images/features/services/img8.png';
import img5 from '../../../images/features/services/img9.png';
import img6 from '../../../images/features/services/img10.png';
import img7 from '../../../images/features/services/img15.png';
import img8 from '../../../images/features/services/img13.png';
import img9 from '../../../images/features/services/img5.png';
import './index.css';
import { Image } from 'antd';

const Gallery = () => {
    const imageArray = [img2,img3,img4,img5,img6,img7, img8, img9]
    return (
        <section className="gallery container">
            <div className="text-center mb-5">
                <div className="section-title mb-3">
                    <h2>Gallery</h2>
                    <p>{/* PUT CONTENT HERE */}</p>
                </div>
            </div>

            <div className="container-fluid">
                <div className="row g-0">
                    <Image.PreviewGroup>
                        {
                            imageArray.map((item, index) => (
                                <div className="col-lg-3 col-md-4 col-sm-12" key={index + 55}>
                                    <div className="gallery-item">
                                        <div className="galelry-lightbox d-flex justify-content-center align-items-center">
                                            <Image src={item} alt="" className="w-100" style={{objectFit:'cover',maxHeight:'280px', minHeight:'280px'}}/>
                                        </div>
                                    </div>
                                </div>
                            ))
                        }
                    </Image.PreviewGroup>
                </div>

            </div>
        </section>
    )
}

export default Gallery