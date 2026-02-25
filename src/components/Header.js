import React, {Component} from "react";
import logo from "../spotify_logo.webp";
import "../App.css";

class Header extends Component {
    constructor(props) {
        super(props)
        this.state =  {
            
        }
    }

    componentDidMount() {
        console.log("La App se ha cargado correctamente");
        
    }
    

    render() {
        return (
            <header class="header">
                <img src={logo}/>
                <p>Explorar</p>
                <p>Cerrar sesión</p>
                <p>Cuenta</p>
            </header>
        )
    }

}

export default Header;

