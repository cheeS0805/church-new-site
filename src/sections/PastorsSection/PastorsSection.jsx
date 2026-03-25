import React from 'react';
import PastorCard from './PastorCard';
import './PastorsSection.scss';

import ioannUstenko from '../../assets/images/pastors/ioann-ustenko.webp';
import dennisKanchurin from '../../assets/images/pastors/dennis-kanchurin.webp';
import andreyVodolazhsky from '../../assets/images/pastors/andrey-vodolazhsky.webp';

const PastorsSection = () => {
    const pastorsData = [
        {
            id: 1,
            name: "Ioann Ustenko",
            role: "SENIOR PASTOR",
            photo: ioannUstenko,
            description: "Leads people to Christ through preaching the Word of God, spiritual mentorship, and prayer support. He helps believers grow in faith, overcome life's challenges, and discover God's will for their lives.",
            social: {
                facebook: "https://www.facebook.com/ioann.ustenko",
                youtube: "https://www.youtube.com/watch?v=zuXCQSGfoRw&list=PLQR60Ona_FQx0x-2j89-y-3TtRY2E4n3G&index=4"
            }
        },
        {
            id: 2,
            name: "Dennis Kanchurin",
            role: "PASTOR",
            photo: dennisKanchurin,
            description: "Cares for the spiritual health of the church community by teaching biblical truths, providing pastoral care, and inspiring people to serve. He creates an atmosphere of love, unity, and spiritual growth in the church.",
            social: {
                facebook: "https://www.facebook.com/denniskanchurin",
                youtube: "https://youtu.be/plGPi6Tm8LU?list=PLQR60Ona_FQx0x-2j89-y-3TtRY2E4n3G&t=13"
            }
        },
        {
            id: 3,
            name: "Andrey Vodolazhsky",
            role: "PASTOR",
            photo: andreyVodolazhsky,
            description: "Proclaims the Gospel through preaching, personal testimony, and the example of his life. He leads people to salvation, strengthens their faith, and prepares them for service to God, forming a living community of Christ's followers.",
            social: {
                facebook: "https://www.facebook.com/avodolazhsky",
                youtube: "https://www.youtube.com/watch?v=cMJ8zCBQf-8&list=PLQR60Ona_FQx0x-2j89-y-3TtRY2E4n3G&index=5"
            }
        }
    ];

    return (
        <section className="pastors-section" aria-labelledby="pastors-title">
            <div className="pastors-section__container">
                <span className="pastors-section__sublabel">SERVING OUR SAVIOR</span>
                <h2 className="pastors-section__title">Meet Our Pastors</h2>

                <div className="pastors-section__grid">
                    {pastorsData.map(pastor => (
                        <PastorCard key={pastor.id} pastor={pastor} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PastorsSection;