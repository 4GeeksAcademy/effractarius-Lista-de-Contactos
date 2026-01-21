import { useEffect } from "react";
import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Home = () => {

  const {store, dispatch} =useGlobalReducer()

	useEffect(() => {
		document.title = "Inicio";
	}, []);

	return (
		<div className="text-center mt-5">
			<h1>Gestor de Contactos</h1>
			<p>
				<img src={rigoImageUrl} />
			</p>
		</div>
	);
}; 