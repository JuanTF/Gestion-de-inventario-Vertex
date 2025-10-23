import { Link } from "react-router-dom";
import { useState, useEffect } from "react"

function UsuarioItem({ id, usuario, nombre, apellido, correo, contrasenia, handlerDeleteUsuario }) {
  return (
    <article className="w-96 bg-gray-100 rounded-xl shadow-lg shadow-gray-700 mx-auto mt-10 p-5">
      <h3 className="text-center text-2xl mb-5">{nombre} {apellido} </h3>
      <p>ID: {id}</p>
      <p>Usuario: {usuario}</p>
      <p>Nombre: {nombre}</p>
      <p>Apellido: {apellido}</p>
      <p>Correo: {correo}</p>
      <p>Contraseña: {contrasenia}</p>
      <div className="flex justify-center my-5">
        <button className="bg-red-700 text-gray-100 w-30 font-semi rounded-xl h-10 hover:bg-red-900 hover:text-gray-200" onClick={handlerDeleteUsuario}>Eliminar</button>
      </div>
    </article>
  )
}

function UsuarioRegistrar() {
  const [usuario, setUsuario] = useState([])
  const [dataForm, setDataForm] = useState({})


  const getUsuario = async () => {
    const allUsuarios = await fetch("http://localhost:8000/api/usuario/usuarios")
    const usuarioJson = await allUsuarios.json()
    setUsuario(usuarioJson)
  }

  const handlerFormInput = (e) => {
    setDataForm({
      ...dataForm,
      [e.target.name]: e.target.value
    })
  }

  {/* Para insertar */}
  const handlerFormSubmit = async (e) => { 
    e.preventDefault()
    await fetch("http://localhost:8000/api/usuario/insert", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(dataForm)
    })
    getUsuario()
  }

  {/* Para obtener los usuarios */}
  useEffect(() => {
    getUsuario()
  })

  {/* Para eliminar usuarios */}
  const handlerDeleteUsuario = async (id) => {
    await fetch(`http://localhost:8000/api/usuario/delete/${id}`, {
      method: "DELETE"
    })
    getUsuario()
  }

  return (
    <main className="w-full min-h-screen bg-gray-300 text-gray-800 pb-10">
      <h1 className="text-3xl font-bold text-center py-10">Formulario de Registro</h1>
      
      <form className="flex flex-col justify-center items-center px-5 my-5" onSubmit={handlerFormSubmit}>
        <input className="bg-gray-100 w-96 h-8 pl-3 text-gray-700 rounded-xl my-3" type="text" name="id"       onChange={handlerFormInput} value={dataForm.id} placeholder="Id..." required/>
        <input className="bg-gray-100 w-96 h-8 pl-3 text-gray-700 rounded-xl my-3" type="text" name="usuario"   onChange={handlerFormInput} value={dataForm.usuario} placeholder="Usuario..." required/>
        <input className="bg-gray-100 w-96 h-8 pl-3 text-gray-700 rounded-xl my-3" type="text" name="nombre"   onChange={handlerFormInput} value={dataForm.nombre} placeholder="Nombre..." required/>
        <input className="bg-gray-100 w-96 h-8 pl-3 text-gray-700 rounded-xl my-3" type="text" name="apellido" onChange={handlerFormInput} value={dataForm.apellido} placeholder="Apellido..." required/>
        <input className="bg-gray-100 w-96 h-8 pl-3 text-gray-700 rounded-xl my-3" type="email" name="correo"  onChange={handlerFormInput} value={dataForm.correo} placeholder="Correo..." required/>
        <input className="bg-gray-100 w-96 h-8 pl-3 text-gray-700 rounded-xl my-3" type="password" name="contrasenia" onChange={handlerFormInput} value={dataForm.contrasenia} placeholder="Contraseña..." required/>
        <input className="h-10 w-32 bg-green-600 text-gray-100 rounded-xl font-semibold hover :cursor-pointe my-3" type="submit" value="Create"/>
        <Link to="/" className="h-10 w-32 bg-blue-600 text-gray-100 rounded-xl font-semibold hover :cursor-pointer flex justify-center items-center mt-3">Ir a login</Link>
      
      </form>

      <div>
        {
          usuario.length === 0 ? "Loader ..." : usuario.map(usuario => (
            <UsuarioItem
              id={usuario.id}
              usuario={usuario.usuario}             
              nombre={usuario.nombre}
              apellido={usuario.apellido}
              correo={usuario.correo}
              contrasenia={usuario.contrasenia}
              handlerDeleteUsuario={() => handlerDeleteUsuario(usuario.id)}
            /> 
          )) 
        }
      </div>
    </main>
  )
}
export default UsuarioRegistrar;
