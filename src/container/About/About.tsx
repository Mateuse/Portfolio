import React from 'react'
import { motion } from 'framer-motion';

import './About.scss';

import images from '../../constants/images';
import text from '../../constants/text';

const abouts = [
    {title: 'Product Engineering', description: "Delivering products end to end, from data modeling and API design to the client, with the long-term maintainability of the codebase in mind.", imgUrl: images.frontend},
    {title: 'Mobile', description: "Cross-platform applications in React Native, engineered for performance, real-time data and a consistent experience across iOS and Android.", imgUrl: images.mobile},
    {title: 'Integrations & APIs', description: "Robust APIs and integration layers, designed and built for reliability, data consistency and scale.", imgUrl: images.api},
    {title: 'Authentication & Security', description: "Authentication, authorization and data isolation designed to keep customer data secure and access predictable as the product grows.", imgUrl: images.backend}
]

const About = () => {
  return (
    <div id="about" className="app__about-section">
        <h2 className="head-text"><div dangerouslySetInnerHTML={{__html: text.aboutOneLiner}}/></h2>
        <div className="app__profiles">
            {abouts.map((about, index) => (
                <motion.div
                    whileInView={{opacity: 1}}
                    whileHover={{scale: 1.1}}
                    transition={{duration: 0.5, type: 'tween'}}
                    className="app__profile-item"

                    key={about.title + index}
                >
                    <img src={about.imgUrl} alt={about.title} />
                    <h2 className="bold-text profile-title" style={{marginTop: 20}}>{about.title}</h2>
                    <h2 className="p-text profile-description" style={{marginTop: 10}}>{about.description}</h2>

                </motion.div>
            ))}
        </div>
    </div>
  )
}

export default About;
