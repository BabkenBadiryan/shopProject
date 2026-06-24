import { SlArrowLeft, SlArrowRight } from "react-icons/sl";
import N1 from './1.jpg';
import N2 from './2.jpg';
import N3 from './3.jpg';
import N4 from './4.jpg';
import N5 from './5.jpg';
import { useState, useRef } from 'react';

export default function Slider() {
    const picture = [N1, N2, N3, N4, N5];
    const [iravichak, setIravichak] = useState(0);

    const depi_dzax = () => {
        iravichak === 0 ? setIravichak(-400) : setIravichak(iravichak + 100);
    }
    
    const depi_aj = () => {
        iravichak === -400 ? setIravichak(0) : setIravichak(iravichak - 100);
    }

  return (
    <div className='slider'>
        <div className="fixed">
            <button onClick={depi_dzax}><SlArrowLeft /></button>
            <button onClick={depi_aj}><SlArrowRight /></button>
        </div>
        {/* Make Slider; */}
        <div className="slider_box" style={{left : iravichak + '%'}}>
            {
                picture.map((elem, index) => {
                    return (
                        <div style={{background : `url(${elem})`}}
                             className="detal" 
                             key={index}></div>
                    )
                })
            }
        </div>
    </div>
  )
}
