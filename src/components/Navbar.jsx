import { Link } from "react-router-dom";

export const Navbar = () => {

	return (
		<nav className="navbar navbar-light bg-light">
			<div className="container">
				<Link to="/">
					<button className="btn btn-secondary">Gestor de Contactos</button>
				</Link>
				<div className="ml-auto d-flex gap-2">
					<Link to="/contacts">
						<button className="btn btn-primary">Contactos</button>
					</Link>
					<Link to="/add-contact">
						<button className="btn btn-success">Añadir Contacto</button>
					</Link>
				</div>
			</div>
		</nav>
	);
};