import React, { useState } from 'react';
import './AboutCoreValuesSection.scss';

const AboutCoreValuesSection = () => {
    const [openValue, setOpenValue] = useState(null);

    const coreValues = [
        {
            id: 1,
            title: 'We value the Lordship of Jesus Christ!',
            description: 'We acknowledge Jesus Christ as the head of our church and fully submit ourselves to His will. In every aspect of our ministry our goal is always to honor and glorify the Lord Jesus Christ.'
        },
        {
            id: 2,
            title: 'We value Bible-centered Preaching and Teaching!',
            description: 'We believe the Bible is God’s inspired authoritative and trustworthy rule of faith and practice for Christians. Therefore, we submit ourselves to its teaching, commit ourselves to do what it says, and yield our lives to become what Christ desires for us to be.'
        },
        {
            id: 3,
            title: 'We value Prayer!',
            description: 'We believe in the power of prayer. Therefore, the ministries and activities our church will be characterized by a reliance on personal and corporate prayer in all areas of our lives and ministry.'
        },
        {
            id: 4,
            title: 'We value Evangelism and World Missions!',
            description: 'We believe in the Great Commission commanded to us by Jesus Christ and we are committed to reaching unsaved and unchurched people locally, nationally and worldwide. We will use every available Christ-honoring means to pursue, win and disciple the people in our sphere of influence.'
        },
        {
            id: 5,
            title: 'We value the Family!',
            description: 'We believe God ordained the family to glorify him. We are committed to cultivate an atmosphere which promotes spiritual growth within the family by reaching families with the gospel, discipling them in Christ-like character and teaching each family member how to fulfill their God-given role.'
        }
    ];

    const toggleValue = (id) => {
        setOpenValue(openValue === id ? null : id);
    };

    return (
        <section className="about-core-values">
            <div className="about-core-values__container">
                
                <h2 className="about-core-values__title">Our Core Values</h2>
                
                <p className="about-core-values__description">
                    Learn more about our values and our story as a church by visiting the about us page.
                </p>

                <div className="about-core-values__list">
                    {coreValues.map((value) => (
                        <div key={value.id} className="about-core-values__item">
                            <div 
                                className="about-core-values__header"
                                onClick={() => toggleValue(value.id)}
                            >
                                <h3 className="about-core-values__heading">{value.title}</h3>
                                <span className="about-core-values__icon">
                                    {openValue === value.id ? '−' : '+'}
                                </span>
                            </div>
                            
                            {openValue === value.id && (
                                <div className="about-core-values__content">
                                    <p className="about-core-values__text">
                                        {value.description}
                                    </p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AboutCoreValuesSection;