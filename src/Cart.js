import './Cart.css';
import { useContext, useRef, useState } from 'react';
import { Context } from './Context';
import { FaAngleLeft } from "react-icons/fa6";
import { AutoTabProvider } from 'react-auto-tab'; // նշել tabbable="false";

export default function Cart() {
    const obj = useContext(Context);
    const ptuyt = useRef();
    const [state, set_state] = useState(0);
    const [up, down] = useState(true);
    
  return (
    <div className='cart' ref={obj.end}>
        <button className='button_end' onClick={() => { obj.end.current.style.clipPath = 'polygon(0 0, 0 0, 0 100%, 0% 100%)' }}><FaAngleLeft /></button>                                                                           
        <div style={{ transform : `rotateY(${state}deg)` }} className="panel_cart" ref={ptuyt} onClick={() => {
            if(state === 0) {
                set_state(state + 180);
            }
            else {
                set_state(0);
            }
            down(!up);
        }}>
            <div className="front"></div>
            <div className="back"></div>
        </div>
        <form>
            <AutoTabProvider>
                <aside>
                    <input type="text" tabbable="false" maxLength={19} placeholder='Number' />
                    <article>X</article>
                </aside>
                <aside>
                    <input type="text" tabbable="false" maxLength={3} placeholder='Ccv' />
                    <article>X</article>
                </aside>
                <aside>
                    <input type="text" tabbable="false" maxLength={5} placeholder='Card Date' />
                    <article>X</article>
                </aside>
                <aside>
                    <input type="text" tabbable="false" placeholder='Name Surname' />
                    <article>X</article>
                </aside>
            </AutoTabProvider>
        </form>
        <button className='okay'>Accept</button>
    </div>
  )
}
// polygon(0 0, 100% 0, 100% 100%, 0% 100%); > bac
// polygon(0 0, 0 0, 0 100%, 0% 100%); > pak
