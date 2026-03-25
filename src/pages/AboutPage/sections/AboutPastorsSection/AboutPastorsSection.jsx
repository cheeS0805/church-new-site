import React from 'react';
import PastorCard from '../../../../sections/PastorsSection/PastorCard';

import './AboutPastorsSection.scss';

import ioannUstenko from '../../../../assets/images/pastors/ioann-ustenko.webp';
import dennisKanchurin from '../../../../assets/images/pastors/dennis-kanchurin.webp';
import andreyVodolazhsky from '../../../../assets/images/pastors/andrey-vodolazhsky.webp';
import nazarUstenko from '../../../../assets/images/pastors/nazar-ustenko.png';
import arturBagdasaryan from '../../../../assets/images/pastors/artur-bagdasaryan.webp';

const AboutPastorsSection = () => {
    const pastorsData = [
        {
            id: 1,
            name: "Ioann Ustenko",
            role: "SENIOR PASTOR",
            photo: ioannUstenko,
            description: "Leads people to Christ through preaching the Word of God, spiritual mentorship, and prayer support.",
            social: {
                facebook: "https://www.facebook.com/ioann.ustenko",
                youtube: "https://www.youtube.com/watch?v=zuXCQSGfoRw"
            }
        },
        {
            id: 2,
            name: "Dennis Kanchurin",
            role: "PASTOR",
            photo: dennisKanchurin,
            description: "Cares for the spiritual health of the church community by teaching biblical truths.",
            social: {
                facebook: "https://www.facebook.com/denniskanchurin",
                youtube: "https://youtu.be/plGPi6Tm8LU"
            }
        },
        {
            id: 3,
            name: "Andrey Vodolazhsky",
            role: "PASTOR",
            photo: andreyVodolazhsky,
            description: "Proclaims the Gospel through preaching, personal testimony, and the example of his life.",
            social: {
                facebook: "https://www.facebook.com/avodolazhsky",
                youtube: "https://www.youtube.com/watch?v=cMJ8zCBQf-8"
            }
        },
        {
            id: 4,
            name: "Artur Bagdasaryan",
            role: "PASTOR",
            photo: arturBagdasaryan,  
            description: "Helps people experience a genuine encounter with God and life transformation through the power of the Gospel.",
            social: {
                facebook: "https://www.facebook.com/artur.bagdasaryan",
                youtube: "https://www.youtube.com/@arturbagdasaryan"
            }
        },
        {
            id: 5,
            name: "Nazar Ustenko",
            role: "YOUTH PASTOR",
            photo: nazarUstenko,  
            description: "Teaches youth the principles of Christian living. Provides individual spiritual support and helps young people in difficult life situations.",
            social: {
                facebook: "https://www.facebook.com/nazar.ustenko",
                youtube: "https://www.youtube.com/@nazarustenko"
            }
        },
       
    ];

    return (
        <section className="about-pastors">
            <div className="about-pastors__container">
                <h2 className="about-pastors__title">Meet Our Pastors</h2>
                <p className="about-pastors__description">
                    Our Directional Leadership Team works together to shape the vision and direction of Find Faith
                </p>
                <div className="about-pastors__grid">
                    {pastorsData.map(pastor => (
                        <PastorCard key={pastor.id} pastor={pastor} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AboutPastorsSection;