function AcercaDe() {
    return (
        <div className="pagina">
            <div className="pagina-header">
                <h1>Acerca De</h1>
                <p className="pagina-subtitulo">Informacion sobre este proyecto</p>
            </div>

            <div className="card acerca-contenido">
                <p>
                    Esta aplicacion fue desarrollada con React y Vite como parte de un proyecto
                    de aprendizaje. Cuenta con autenticacion, rutas protegidas y navegacion
                    entre multiples vistas.
                </p>
                <div className="acerca-tags">
                    <span className="tag">React</span>
                    <span className="tag">Vite</span>
                    <span className="tag">React Router</span>
                    <span className="tag">SweetAlert2</span>
                </div>
            </div>
        </div>
    )
}

export default AcercaDe
