import React, { useRef } from 'react'
import DrawIcon from './DrawIcon'
import { letters } from '../data/letters'
import {animate,svg,stagger} from 'animejs'
import './NameDrow.css'

const NameDrow = () => {
  const svgRef = useRef(null)
  const handleClick=()=>{
    const paths = svgRef.current.querySelectorAll('path')
    animate(svg.createDrawable(paths), {
      draw: ['0 0', '0 1'],
      ease: 'inOutQuad',
      duration: 2000,
      delay: stagger(150)
    });
  }

  return (
    <section className='name-draw'>
        <button className='btn' onClick={handleClick}>anime click</button>
        <svg ref={svgRef} className='name'
        viewBox='0 0 705 75'>
            {letters.map((d,i)=>(
                <path key={i} d={d}/>
            ))}
        </svg>
    </section>
  )
}

export default NameDrow
