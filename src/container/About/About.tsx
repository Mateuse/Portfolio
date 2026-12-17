import React from 'react'
import { motion } from 'framer-motion';

import './About.scss';

import images from '../../constants/images';
import text from '../../constants/text';

const abouts = [
    {title: 'Product Engineering', description: "I own features end to end, from the data model and API to the screens people use every day", imgUrl: images.frontend},
    {title: 'Mobile', description: "I build React Native apps with real-time updates, push notifications and rich photo tools", imgUrl: images.mobile},
    {title: 'Integrations & APIs', description: "I design integrations that stay reliable: idempotent webhooks, two-way sync, public APIs and MCP servers", imgUrl: images.api},
    {title: 'Auth & Security', description: "I build sign-in and permissions that keep every customer's data where it belongs, from TOTP and LDAP to role-based access", imgUrl: images.backend}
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
