import "./Host.scss";

function Host ({ host }) {
    const [prenom, nom] = host.name.split(" ");
  return (

    <div className="host">
        <div className="host-name">
            <p className="host-name-prenom">{prenom}</p>
            <p className="host-name-nom">{nom}</p>
        </div>
      <img
        className="host-picture"
        src={host.picture}
        alt={`Photo de la personne : ${host.name}`}
      />
    </div>
  );
};

export default Host;
