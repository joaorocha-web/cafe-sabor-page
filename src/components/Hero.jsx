import './Hero.css';

export default function Hero({whatsApp}){
    return <section className="hero">
        <div className="hero-text">
            <h1>Café Sabor - Cestas Gourmet</h1>
            <p>Uma cesta especial, para pessoas especiais!</p>
            <a href={whatsApp}>Presentear Alguém</a>
        </div>
        <img src="images/hero-cesta.PNG" alt="" className="hero-img"/>
    </section>
}
