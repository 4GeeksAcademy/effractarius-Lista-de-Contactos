import { useContext, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ContactContext } from '../context/ContactContext';
import ContactCard from '../components/ContactCard';
import Modal from '../components/Modal';

const Contact = () => {
    const { contacts, loading, error, deleteContact } = useContext(ContactContext);
    const [modalOpen, setModalOpen] = useState(false);
    const [contactToDelete, setContactToDelete] = useState(null);

	useEffect(() => {
		document.title = "Lista de Contactos";
	}, []);

    const handleDeleteClick = (contact) => {
        setContactToDelete(contact);
        setModalOpen(true);
    };

    const handleConfirmDelete = async () => {
        if (contactToDelete) {
            await deleteContact(contactToDelete.id);
            setModalOpen(false);
            setContactToDelete(null);
        }
    };

    const handleCloseModal = () => {
        setModalOpen(false);
        setContactToDelete(null);
    };

    if (loading && contacts.length === 0) {
        return (
            <div className="container mt-5">
                <div className="text-center">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">Cargando...</span>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container mt-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1>Lista de Contactos</h1>
                <Link to="/add-contact" className="btn btn-success">
                    Añadir Nuevo Contacto
                </Link>
            </div>

            {error && (
                <div className="alert alert-danger" role="alert">
                    {error}
                </div>
            )}

            {contacts.length === 0 ? (
                <div className="alert alert-info" role="alert">
                    No hay contactos aún. ¡Añade tu primer contacto!
                </div>
            ) : (
                <div>
                    {contacts.map((contact) => (
                        <ContactCard
                            key={contact.id}
                            contact={contact}
                            onDelete={handleDeleteClick}
                        />
                    ))}
                </div>
            )}

            <Modal
                isOpen={modalOpen}
                onClose={handleCloseModal}
                onConfirm={handleConfirmDelete}
                title="Eliminar Contacto"
                message={`¿Está seguro de que desea eliminar a ${contactToDelete?.name}? Esta acción no se puede deshacer.`}
            />
        </div>
    );
};

export default Contact;
