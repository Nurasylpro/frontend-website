import React from 'react'
import { google, slack ,atlassian,dropbox,shopify } from './imports'
import './brand.css'
const brand = () => {
  return (
    <div className='container2'>
      <div className='google'>
        <img src = {google}/>
      </div>
      <div className='slack'>
        <img src = {slack}/>
      </div>
      <div className='atlassian'>
        <img src = {atlassian}/>
      </div>
      <div className='dropbox'>
        <img src = {dropbox}/>
      </div>
      <div className='shopify'>
        <img src = {shopify}/>
      </div>
    </div>
  )
}

export default brand
