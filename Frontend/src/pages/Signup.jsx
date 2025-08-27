import React from 'react'
import signupimage from '../assets/signup.png';
import Template from '../components/Template'
const Signup = ({setIsLoggedIn}) => {
  return (
    <div>

<Template title="Join the Millions learning to code with StudyNotion for free" desc1="Build Skills for Today, Tomorrow, and Beyond." desc2="Education to future-proof your career." image={signupimage} formType="signup" setIsLoggedIn={setIsLoggedIn}/>

    </div>
  )
}

export default Signup