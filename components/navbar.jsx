import Link from 'next/link'


export default function Navbar(){
    return(
        <div className="navbar">
            <div>
                <img src="/x-logo.png" alt="Logo" className="logo"/>
            </div>
        
            <div className="linkContainer">
                <ul>
                    <li><Link href='/'>Bogga Hore</Link></li>
                    <li><Link href='/'>Casharada</Link></li>
                    <li><Link href='/'>Ku Saabsan</Link></li>
                    <li><Link href='/'>Nala Soo Xiriir</Link></li>
                </ul>
            </div>
            
            <div className="buttonContainer">
                <button className="button">Cashar Bilaash Ah</button>
            </div>
            
        </div>
    )
}