import { Link } from 'react-router-dom';



export default function Register({goToIniciarSesion, goToProfile}){

   
    const handleRegisterClick = () => {
    console.log('Botón Regístrate aquí clickeado'); // ← Agrega esto
    goToIniciarSesion();}

    
     const handleProfileClick = () => {
        console.log('Registrarse clickeado');
        goToProfile();
    }
          


    return (
        <div className='container'>
            <form className="card"  action='submit'>
            <h1>Registrate aquí</h1>
                <div className="input-label-container">
                    <label>Nombre</label>
                    <input id = 'nombre' type="text"/>
               </div>  

                <div className="input-label-container">
                    <label>Apellido</label>
                    <input id = 'apellido' type="text"/>
                </div>

                <div className="input-label-container">
                    <label>Correo</label>
                    <input id = 'email' type="email"/>     
                </div>

                <div className="input-label-container">
                    <label>Contraseña</label>
                    <input id = 'password' type="password"/>
                </div>    

                <div className="input-label-container">
                    <label>Repetir Contraseña</label>
                    <input id = 'confirm-password' type="password"/>
                </div>

                <div className="input-label-container">
                    <label>Fecha Nacimiento</label>
                    <input id='Fecha-Nacimiento' type="date"/>

                </div>             
               <button className='login-button' type='button' onClick={handleProfileClick}>
                    Registrarse
                </button>
                <span>Ya tienes una cuenta? <button type='button' onClick={handleRegisterClick}>Iniciar Sesion</button></span>
                </form>
        </div>
    )
}