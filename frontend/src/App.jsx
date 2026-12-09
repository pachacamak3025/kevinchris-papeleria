import { useState, useEffect } from 'react'
import './App.css'

const API = 'http://127.0.0.1:8000/api/productos'

function App() {
  const [productos, setProductos] = useState([])
  const [mensaje, setMensaje] = useState('')
  const [formulario, setFormulario] = useState({
    nombre: '',
    categoria: '',
    precio: '',
    stock: ''
  })

  // Consultar los productos desde Laravel
  useEffect(() => {
    fetch(API)
      .then(respuesta => {
        if (!respuesta.ok) {
          throw new Error('Error de conexión')
        }
        return respuesta.json()
      })
      .then(datos => setProductos(datos))
      .catch(() => setMensaje('Error al conectar con Laravel'))
  }, [])

  // Capturar los datos del formulario
  const manejarCambio = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value
    })
  }

  // Registrar un nuevo producto
  const registrarProducto = async (e) => {
    e.preventDefault()
    setMensaje('')

    try {
      const respuesta = await fetch(API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formulario)
      })

      const datos = await respuesta.json()

      if (respuesta.ok) {
        setProductos(anteriores => [
          ...anteriores,
          { ...datos.producto, id: Date.now() }
        ])

        setMensaje(datos.mensaje)

        setFormulario({
          nombre: '',
          categoria: '',
          precio: '',
          stock: ''
        })
      } else {
        setMensaje(datos.message || 'Verifique los datos ingresados')
      }
    } catch {
      setMensaje('Error de conexión con el servidor')
    }
  }

  return (
    <div className="contenedor">

      <header className="encabezado">
        <h1>KEVINCHRIS PAPELERÍA</h1>
        <p>Sistema de gestión de inventario</p>
      </header>

      <section className="tarjeta">
        <h2>Registrar producto</h2>

        <form onSubmit={registrarProducto}>

          <label>Nombre del producto</label>
          <input
            type="text"
            name="nombre"
            value={formulario.nombre}
            onChange={manejarCambio}
            placeholder="Ingrese el nombre"
            maxLength="100"
            required
          />

          <label>Categoría</label>
          <input
            type="text"
            name="categoria"
            value={formulario.categoria}
            onChange={manejarCambio}
            placeholder="Ingrese la categoría"
            maxLength="100"
            required
          />

          <label>Precio ($)</label>
          <input
            type="number"
            name="precio"
            value={formulario.precio}
            onChange={manejarCambio}
            min="0"
            step="0.01"
            required
          />

          <label>Cantidad disponible</label>
          <input
            type="number"
            name="stock"
            value={formulario.stock}
            onChange={manejarCambio}
            min="0"
            step="1"
            required
          />

          <button type="submit">
            Registrar producto
          </button>

        </form>

        {mensaje && <p className="mensaje">{mensaje}</p>}
      </section>

      <section className="tarjeta">
        <h2>Inventario de productos</h2>

        <table>
          <thead>
            <tr>
              <th>Producto</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Stock</th>
            </tr>
          </thead>

          <tbody>
            {productos.map(producto => (
              <tr key={producto.id}>
                <td>{producto.nombre}</td>
                <td>{producto.categoria}</td>
                <td>${Number(producto.precio).toFixed(2)}</td>
                <td>{producto.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <footer>
        KEVINCHRIS Papelería © 2026
      </footer>

    </div>
  )
}

export default App