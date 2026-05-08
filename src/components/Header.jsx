import './Header.css';

export default function Header({whatsApp}) {
    return <header>
        <img src="../images/cs-logo.PNG" alt="" />
        <menu>
            <li>
                <a href={whatsApp}>Fale conosco</a>
            </li>
        </menu>
    </header>
}