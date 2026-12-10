import React from 'react'
import { icons } from '../data/icons'
import DrawIcon from './DrawIcon'
import './DrawIcons.css'
import { svg } from 'animejs'

const DrawIcons = () => {
  return (
    <section className='draw-icons'>
        {icons.map((icon)=>(
            <DrawIcon
            key={icon.id}
            d={icon.d}
            viewBox={icon.viewBox}
            color={icon.color}
            />
        ))}    
    </section>
  )
}

export default DrawIcons
