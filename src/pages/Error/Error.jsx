import './error.css'


function Error() {
  return (
    <div className="page">
      <div className="error-container">
        <h1 className="error-title">404</h1>
        <p className="error-message">Oups! La page que vous demandez n'existe pas.</p>
        {/* Dans le chapitre 2, ce lien <a> sera remplacé par un <Link> */}
        <a href="/" className="error-link">
          Retourner sur la page d'acceuil
        </a>
      </div>
    </div>
  )
}

export default Error
