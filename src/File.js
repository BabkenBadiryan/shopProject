import { CgColorPicker } from 'react-icons/cg';
import { AiFillShopping } from 'react-icons/ai';
import { useContext } from 'react';
import { Context } from './Context';

export default function File() {
    const obj = useContext(Context);
    
  return (
    <header>
        <div className="header">
          <div className="box">
              <h1>Only - Shop</h1>
              <p className='opaci' ref={obj.for_name_write}>Product Name</p>
              <p className='money'>{obj.money}Դ.</p>
              <div className="btns">
                  <button onClick={() => {
                    obj.set_global_page(!obj.global_page);
                    // Երբ կբացվի Carzine_ն Կփակվի Գլխավոր Scroll_ը;
                    document.body.style.overflowY = !obj.global_page ? 'hidden' : 'scroll';
                  }}>
                      <span>{obj.shop_list.length}</span>
                      <AiFillShopping />
                  </button>
                  <button>
                      <input type="color" onChange={(event) => { obj.set_prod_color(event.target.value); }} />
                      <CgColorPicker />
                  </button>
              </div>
          </div>
        </div>
    </header>
  )
}
