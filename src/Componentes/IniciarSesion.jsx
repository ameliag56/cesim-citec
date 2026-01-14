import   {useState} from 'react'
import './login.css'
import { Link } from 'react-router-dom';

export default function IniciarSesion({goToRegister, goToProfile}){

    const [formValues, setformValues] = useState({
        email: undefined, password: undefined
    })

   const handleRegisterClick = () => {
    console.log('Botón Regístrate aquí clickeado'); // ← Agrega esto
    goToRegister();}
    
    const handleProfileClick = () => {
        console.log('Registrarse clickeado');
        goToProfile();
    }
    return (
        <div className='container'>
                <form className="card" action="submit">
                <h1>Gestión de Salud Pública</h1>
                <div className='input-label-container'>
                <label>Correo</label>
                <input id='email' type="email" onChange={(event)=>{
                    setformValues({
                        ...formValues,
                        email: event.currentTarget.value
                    })
                }} />
                </div>
                <div className='input-label-container'>
                <label>Contraseña</label>
                <input id='password' type="password"  onChange={(event)=>{
                    setformValues({
                        ...formValues,
                        password : event.currentTarget.value
                    })
                }}/>
                </div>
                <button className='login-button' type='button' onClick={handleProfileClick}>
                   Iniciar Sesión
                </button>
                <span>No tiene cuenta? <button type='button'onClick={handleRegisterClick}>Registro aqui</button></span>
                </form>
    </div>
    )
    
} 

