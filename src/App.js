import './App.css';
import File from './File';
import Slider from './silder_image/Slider';
import Product from './Product';
import { Context } from './Context';
import { useRef, useState } from 'react';
import Carzine from './Carzine';
import Cart from './Cart';

function App() {
  // Այն Փոփոխականները որոնք պատրաստվել են այստեղ > Ուշադրություն նրանք Տարբեր Js Ֆայլերում դեր ունեն;
  const [prod_color, set_prod_color] = useState('#000000');
  const [shop_list, set_shop_list] = useState([]);
  const [money, set_money] = useState(Math.round(Math.random() * 2500) * 100);
  const for_name_write = useRef();
  const [global_page, set_global_page] = useState(false);
  const [total, set_total] = useState(0);
  const end = useRef();

  // Ջնջել Աղբամանին Սեխմելու ժամանակ;
  const remove_element = (sexmac_detal) => {
    set_shop_list([...shop_list.filter(del => del !== sexmac_detal)]);
  }
  
  const add_carzine_element = (sexmac_detal) => {
      set_shop_list([...shop_list, sexmac_detal]); // Ավելացնել Նոր Զանգվածում, Սեխմաց Դետալններիս;
  };

  // Ուղղարկաման Համար;
  let obj = {
    prod_color, set_prod_color,
    shop_list, set_shop_list,
    add_carzine_element,
    money, set_money,
    for_name_write,
    global_page, set_global_page,
    total, set_total,
    remove_element,
    end,
  };

  return (
    <Context.Provider value={obj}>
      <div className="App">
        <File />
        <Slider />
        <Product />
        <Carzine />
        <Cart />
      </div>
    </Context.Provider>
  );
}

export default App;