import React from 'react'
import Script from 'next/script' // to use scripts in the file

const About = () => {
  return (
    <div>
        <Script>
            {`alert("Welcome to about");`}
        </Script>
      About us
    </div>
  )
}

export default About
