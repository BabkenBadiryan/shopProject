import { AiFillShopping } from 'react-icons/ai';
import './Product.css';
import { list } from './object';
import Zoom from 'react-medium-image-zoom';
import { Context } from './Context';
import { useContext } from 'react';

export default function Product() {
    const obj = useContext(Context);
    
    return (
        <div className='product'>
            <div className='box'>
                {
                    list.map((elem, index) => {
                        return (
                            <div className="block" key={elem.id}>
                                <div className="for_block">
                                    <p>{elem.name}</p>
                                    <div className="img" style={{background : `linear-gradient(to left top, ${obj.prod_color}50, transparent), url("${elem.img}")`}}>
                                        <Zoom>
                                            <img src={elem.img} alt="" style={{opacity : '0'}} />
                                        </Zoom>
                                    </div>
                                    <font>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores ipsam impedit aliquam aperiam nulla veniam ratione culpa ullam molestiae!</font>
                                    <span>{elem.price}Դ․</span>
                                    <button className='for_carzine' onClick={() => {
                                        if(obj.shop_list.includes(elem)) {
                                            alert('Դուք Արդեն ընտրել եք Տվյալ Ապրանքին՛');
                                            return false;
                                        }
                                        else {
                                            if(obj.money < elem.price) {
                                                alert('Դուք Չունեք Բավարար Գումար');
                                            }
                                            else {
                                                obj.add_carzine_element(elem);
                                                obj.set_money(obj.money - elem.price);
                                                obj.for_name_write.current.style.opacity = "1";
                                                obj.for_name_write.current.textContent = elem.name;
                                                obj.set_total(obj.total + elem.price);
                                                
                                                setTimeout(() => {
                                                    obj.for_name_write.current.style.opacity = "0";
                                                }, 1500);
                                            }
                                        }
                                    }}><AiFillShopping /></button>
                                </div>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}
