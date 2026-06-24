import { AiFillDelete } from 'react-icons/ai';
import './Carzine.css';
import { Context } from './Context';
import { useContext, useState } from 'react';

export default function Carzine() {
    const obj = useContext(Context);
    const [is_quan, set_is_quan] = useState(0);
    const [count, set_count] = useState(0);
    
    return (
        <div className='carzine' style={{ clipPath: obj.global_page ? 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)' : 'polygon(0 0, 0 0, 0 100%, 0 100%)' }}>
            <div className="carzine_box">
                {
                    obj.shop_list.map((elem, index) => {
                        return (
                            <div className="carzine_items" key={elem.id}>
                                <div className="black_section">
                                    <img src={elem.img} alt="" />
                                    <h3>{elem.name}</h3>
                                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores ipsam impedit aliquam aperiam nulla veniam ratione culpa ullam molestiae!</p>
                                    <h3>{elem.isQuan}Դ․</h3>
                                    <div className="btns">
                                        <button onClick={() => {
                                            if(elem.count <= 1) {
                                                return false;
                                            }
                                            else {
                                                set_is_quan(elem.isQuan -= elem.price);
                                                obj.set_money(obj.money += elem.price);
                                                set_count(elem.count -= 1);
                                                obj.set_total(obj.total - elem.price);
                                            }
                                        }}>-</button>
                                        <span>{elem.count}</span>
                                        <button onClick={() => {
                                            if(obj.money < elem.price) {
                                                alert('Անբավարար Միջոցններ;');
                                                return false;
                                            }
                                            else {
                                                set_is_quan(elem.isQuan += elem.price);
                                                obj.set_money(obj.money -= elem.price);
                                                set_count(elem.count += 1);
                                                obj.set_total(obj.total + elem.price);
                                            }
                                        }}>+</button>
                                    </div>
                                    <button onClick={() => {
                                        obj.remove_element(elem);
                                        obj.set_total(obj.total - elem.isQuan);
                                        obj.set_money(obj.money += elem.isQuan);
                                    }}><AiFillDelete /></button>
                                </div>
                            </div>
                        )
                    })
                }
                <div className="for_total">
                    <button>Total : {obj.total}Դ․</button>
                    <button onClick={() => { obj.end.current.style.clipPath = 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)'; }}>Pay With Cart</button>
                </div>
            </div>
        </div>
    )
}

// polygon(0 0, 100% 0, 100% 100%, 0% 100%) > Bac;
// polygon(0 0, 0 0, 0 100%, 0 100%) > Pak

