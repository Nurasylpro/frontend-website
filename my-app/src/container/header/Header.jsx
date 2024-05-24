import React from 'react'
import imag from 'C:/Users/nuamy/Desktop/full ready front end wesite/my-app/src/assets/ai.png'
import people from 'C:/Users/nuamy/Desktop/full ready front end wesite/my-app/src/assets/people.png'
import './Header.css'
const Header = () => {
  return (
    <div className='container'>
      <div className='container-content'>
      <div className='top-container'>
        <h1 gradient__text>Let’s Build Something amazing with GPT-3 OpenAI</h1>
        <p>Yet bed any for travelling assistance indulgence unpleasing. Not thoughts all exercise blessing. Indulgence way everything joy alteration boisterous the attachment. Party we years to order allow asked of.</p>
        <div className='input-container'>
        <input type="email" placeholder="Your Email Address" />
        <button type="button">Get Started</button>
        </div>
      </div>
      <div className='bottom-container'>
      <img src={people} />
        <p>1,600 people requested access a visit in last 24 hours</p>
      </div>
      </div>
      <div className='image'>
        <img src = {imag} />
      </div>
    </div>
  )
}

export default Header
