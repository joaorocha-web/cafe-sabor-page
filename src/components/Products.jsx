import {useState, useEffect} from 'react'
import { supabase } from '../lib/supabase'
import './Products.css'

export default function Products(){
    const [products, setProducts] = useState([]);

    useEffect(() => {
        let isMounted = true;

        supabase
        .from('produtos')
        .select('*')
        .then(({ data, error }) => {
            if (error) {
            console.log(error)
            return
            }

            if (isMounted) {
            setProducts(data)
            }
        })

        return () => {
        isMounted = false;
        }
    }, [])

    return <section className="products">
        {products.map((product) => (
            <div key={product.id} className="product-card">
                <div className="blur"></div>
                <div className="product-img">
                    <img src={"images/" + product.imagem_url} alt={product.titulo}/>  
                </div>
                <div className="product-info">
                    <h2>{product.titulo}</h2>
                    <p>{product.descricao}</p>
                    <span>R$ {product.preco}</span>
                    <button>Encomendar</button>
                </div>
            </div>
        ))}
    </section>
}
