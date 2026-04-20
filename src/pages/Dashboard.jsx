// =======================================================
// CAPA DE PRESENTACIÓN  -  Dashboard (Inventario)
// -------------------------------------------------------
// Zona protegida del sistema. Muestra el inventario de
// DecoraDesign y permite agregar, editar y eliminar
// productos.
// Accede al estado local; en una versión con backend
// real, los datos vendrían de productoDAO → productoService.
// =======================================================

import { useState, useRef } from 'react'
import { useNavigate }      from 'react-router-dom'
import { cerrarSesion }     from '../services/authService'

// ── Constantes ───────────────────────────────────────────
const CATEGORIAS = ['Mesa', 'Sofá', 'Silla', 'Cama', 'Estantería', 'Escritorio', 'Armario', 'Otro']

const INITIAL_PRODUCTOS = [
  { id: 1, nombre: 'Producto 1', categoria: 'Mesa',  cantidad: 5,  precio: 1000000 },
  { id: 2, nombre: 'Producto 2', categoria: 'Sofá',  cantidad: 10, precio: 300000  },
  { id: 3, nombre: 'Producto 3', categoria: 'Silla', cantidad: 7,  precio: 120000  },
]

// ── Utilidades ────────────────────────────────────────────
function formatPrice(n) {
  return '$' + Number(n).toLocaleString('es-CL')
}

function getCurrentDate() {
  return new Date().toLocaleDateString('es-CL', {
    day: 'numeric', month: 'long', year: 'numeric',
  })
}

// ── Toast hook ────────────────────────────────────────────
function useToast() {
  const [msg,     setMsg]     = useState('')
  const [visible, setVisible] = useState(false)
  const timer = useRef(null)

  function showToast(text) {
    setMsg(text)
    setVisible(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setVisible(false), 2800)
  }

  return { msg, visible, showToast }
}

// ── Componente: Empty State ───────────────────────────────
function EmptyState() {
  return (
    <tr>
      <td colSpan={5}>
        <div className="empty-state">
          <svg fill="none" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" stroke="currentColor"
              d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25
                 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0
                 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375
                 c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z"/>
          </svg>
          <p>No hay productos registrados</p>
        </div>
      </td>
    </tr>
  )
}

// ── Componente: Modal Editar ──────────────────────────────
function ModalEditar({ producto, onClose, onSave }) {
  const [form, setForm] = useState({ ...producto })

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSave() {
    if (!form.nombre.trim() || !form.categoria || form.cantidad === '' || form.precio === '') return
    onSave({ ...form, cantidad: Number(form.cantidad), precio: Number(form.precio) })
  }

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2>Editar Producto</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="form-group">
            <label>Nombre</label>
            <input name="nombre" value={form.nombre} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Categoría</label>
            <select name="categoria" value={form.categoria} onChange={handleChange}>
              {CATEGORIAS.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Cantidad</label>
            <input name="cantidad" type="number" min="0" value={form.cantidad} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Precio ($)</label>
            <input name="precio" type="number" min="0" value={form.precio} onChange={handleChange} />
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>Cancelar</button>
          <button className="btn-save"   onClick={handleSave}>Guardar cambios</button>
        </div>
      </div>
    </div>
  )
}

// ── Página: Inicio (resumen del inventario) ───────────────
function PaginaInicio({ productos }) {
  const total = productos.length
  const stock = productos.reduce((a, p) => a + p.cantidad, 0)
  const valor = productos.reduce((a, p) => a + p.precio * p.cantidad, 0)

  return (
    <>
      <div className="main-header">
        <h1>Inventario <em>Actual</em></h1>
        <span className="badge">{total} {total === 1 ? 'producto' : 'productos'}</span>
      </div>

      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-label">Total Productos</div>
          <div className="stat-value">{total}</div>
          <div className="stat-sub">artículos registrados</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Unidades en Stock</div>
          <div className="stat-value">{stock}</div>
          <div className="stat-sub">unidades disponibles</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Valor del Inventario</div>
          <div className="stat-value small">{formatPrice(valor)}</div>
          <div className="stat-sub">valor total estimado</div>
        </div>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Nombre</th><th>Categoría</th><th>Cantidad</th><th>Precio</th>
            </tr>
          </thead>
          <tbody>
            {productos.length === 0
              ? <EmptyState />
              : productos.map(p => (
                <tr key={p.id}>
                  <td className="product-name">{p.nombre}</td>
                  <td><span className="category-badge">{p.categoria}</span></td>
                  <td className={`quantity ${p.cantidad <= 3 ? 'low' : 'ok'}`}>{p.cantidad}</td>
                  <td className="price">{formatPrice(p.precio)}</td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </>
  )
}

// ── Página: Editar / Eliminar ─────────────────────────────
function PaginaEditar({ productos, onEditar, onEliminar }) {
  return (
    <>
      <div className="main-header">
        <h1>Editar <em>/ Eliminar</em></h1>
        <span className="badge">Gestión de productos</span>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Nombre</th><th>Categoría</th><th>Cantidad</th><th>Precio</th><th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.length === 0
              ? <EmptyState />
              : productos.map(p => (
                <tr key={p.id}>
                  <td className="product-name">{p.nombre}</td>
                  <td><span className="category-badge">{p.categoria}</span></td>
                  <td className={`quantity ${p.cantidad <= 3 ? 'low' : 'ok'}`}>{p.cantidad}</td>
                  <td className="price">{formatPrice(p.precio)}</td>
                  <td className="actions">
                    <button className="btn-edit"   onClick={() => onEditar(p)}>Editar</button>
                    <button className="btn-delete" onClick={() => onEliminar(p.id)}>Eliminar</button>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </>
  )
}

// ── Página: Filtrar por categoría ─────────────────────────
function PaginaFiltrar({ productos }) {
  const [filtro, setFiltro] = useState('')
  const cats  = [...new Set(productos.map(p => p.categoria))]
  const lista = filtro ? productos.filter(p => p.categoria === filtro) : productos

  return (
    <>
      <div className="main-header">
        <h1>Filtrar por <em>Categoría</em></h1>
        <span className="badge">Búsqueda avanzada</span>
      </div>

      <div className="filter-tabs">
        <button
          className={`filter-tab ${filtro === '' ? 'active' : ''}`}
          onClick={() => setFiltro('')}
        >
          Todos
        </button>
        {cats.map(c => (
          <button
            key={c}
            className={`filter-tab ${filtro === c ? 'active' : ''}`}
            onClick={() => setFiltro(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Nombre</th><th>Categoría</th><th>Cantidad</th><th>Precio</th>
            </tr>
          </thead>
          <tbody>
            {lista.length === 0
              ? <EmptyState />
              : lista.map(p => (
                <tr key={p.id}>
                  <td className="product-name">{p.nombre}</td>
                  <td><span className="category-badge">{p.categoria}</span></td>
                  <td className={`quantity ${p.cantidad <= 3 ? 'low' : 'ok'}`}>{p.cantidad}</td>
                  <td className="price">{formatPrice(p.precio)}</td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </>
  )
}

// ── Dashboard principal ───────────────────────────────────
export default function Dashboard() {
  const navigate = useNavigate()

  // Estado de navegación interna
  const [pagina,    setPagina]    = useState('inicio')
  // Estado del inventario
  const [productos, setProductos] = useState(INITIAL_PRODUCTOS)
  const [nextId,    setNextId]    = useState(4)
  const [editando,  setEditando]  = useState(null)
  const { msg, visible, showToast } = useToast()

  // Formulario de nuevo producto (sidebar)
  const [form, setForm] = useState({ nombre: '', categoria: '', cantidad: '', precio: '' })

  function handleFormChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // ── Acciones del inventario ───────────────────────────
  function agregarProducto() {
    if (!form.nombre.trim() || !form.categoria || form.cantidad === '' || form.precio === '') {
      showToast('⚠ Completa todos los campos')
      return
    }
    setProductos([...productos, {
      id:        nextId,
      nombre:    form.nombre.trim(),
      categoria: form.categoria,
      cantidad:  Number(form.cantidad),
      precio:    Number(form.precio),
    }])
    setNextId(nextId + 1)
    setForm({ nombre: '', categoria: '', cantidad: '', precio: '' })
    showToast('✓ Producto agregado correctamente')
  }

  function eliminar(id) {
    if (!window.confirm('¿Eliminar este producto del inventario?')) return
    setProductos(productos.filter(p => p.id !== id))
    showToast('✓ Producto eliminado')
  }

  function guardarEdicion(actualizado) {
    setProductos(productos.map(p => p.id === actualizado.id ? actualizado : p))
    setEditando(null)
    showToast('✓ Producto actualizado')
  }

  // ── Cerrar sesión (authService) ───────────────────────
  function handleCerrarSesion() {
    cerrarSesion()
    navigate('/login')
  }

  const PAGES       = ['inicio', 'editar', 'filtrar']
  const PAGE_LABELS = {
    inicio:  '⌂ Inicio',
    editar:  'Editar / Eliminar',
    filtrar: 'Filtrar por categoría',
  }

  return (
    <>
      {/* ── HEADER ── */}
      <header className="header">
        <div className="logo">
          <div className="logo-icon">
            <svg viewBox="0 0 24 24">
              <path d="M2 20h20v2H2zM4 10h2v9H4zm7 0h2v9h-2zm7 0h2v9h-2zM2 7l10-5 10 5z"/>
            </svg>
          </div>
          <div className="logo-text">
            <span className="logo-name">DecoraDesign</span>
            <span className="logo-sub">Diseño Exclusivo</span>
          </div>
        </div>

        <nav className="nav">
          {PAGES.map(p => (
            <button
              key={p}
              className={`nav-btn ${pagina === p ? 'active' : ''}`}
              onClick={() => setPagina(p)}
            >
              {PAGE_LABELS[p]}
            </button>
          ))}
        </nav>

        <div className="header-right">
          <div className="header-date">{getCurrentDate()}</div>
          <button className="btn-logout" onClick={handleCerrarSesion}>
            Cerrar sesión
          </button>
        </div>
      </header>

      {/* ── LAYOUT ── */}
      <div className="layout">

        {/* SIDEBAR — formulario nuevo producto */}
        <aside className="sidebar">
          <div className="sidebar-title">Nuevo Producto</div>

          <div className="form-group">
            <label>Nombre</label>
            <input
              name="nombre"
              value={form.nombre}
              onChange={handleFormChange}
              placeholder="Ej: Sofá Oslo"
            />
          </div>
          <div className="form-group">
            <label>Categoría</label>
            <select name="categoria" value={form.categoria} onChange={handleFormChange}>
              <option value="">— Seleccionar —</option>
              {CATEGORIAS.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Cantidad</label>
            <input
              name="cantidad"
              type="number"
              min="0"
              value={form.cantidad}
              onChange={handleFormChange}
              placeholder="0"
            />
          </div>
          <div className="form-group">
            <label>Precio ($)</label>
            <input
              name="precio"
              type="number"
              min="0"
              value={form.precio}
              onChange={handleFormChange}
              placeholder="0"
            />
          </div>
          <button className="btn-primary" onClick={agregarProducto}>
            + Agregar Producto
          </button>
        </aside>

        {/* MAIN — páginas del inventario */}
        <main className="main">
          {pagina === 'inicio'  && <PaginaInicio  productos={productos} />}
          {pagina === 'editar'  && <PaginaEditar  productos={productos} onEditar={setEditando} onEliminar={eliminar} />}
          {pagina === 'filtrar' && <PaginaFiltrar productos={productos} />}
        </main>
      </div>

      {/* MODAL de edición */}
      {editando && (
        <ModalEditar
          producto={editando}
          onClose={() => setEditando(null)}
          onSave={guardarEdicion}
        />
      )}

      {/* TOAST de notificaciones */}
      <div className={`toast ${visible ? 'show' : ''}`}>{msg}</div>
    </>
  )
}
