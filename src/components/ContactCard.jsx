import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';

const ContactCard = ({ contact, onDelete }) => {
    const navigate = useNavigate();

    const handleEdit = () => {
        navigate(`/add-contact/${contact.id}`);
    };

    const getImageSrc = () => {
        if (contact.image_url && contact.image_url.trim()) {
            return contact.image_url;
        }
        return `https://ui-avatars.com/api/?name=${encodeURIComponent(contact.name)}&size=100&background=random`;
    };

    return (
        <div className="card mb-3">
            <div className="card-body">
                <div className="row align-items-center">
                    <div className="col-md-2 text-center">
                        <img
                            src={getImageSrc()}
                            alt={contact.name}
                            className="rounded-circle"
                            style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                        />
                    </div>
                    <div className="col-md-8">
                        <h5 className="card-title mb-2">{contact.name}</h5>
                        <p className="card-text mb-1">
                            <i className="fas fa-map-marker-alt me-2"></i>
                            {contact.address}
                        </p>
                        <p className="card-text mb-1">
                            <i className="fas fa-phone me-2"></i>
                            {contact.phone}
                        </p>
                        <p className="card-text mb-0">
                            <i className="fas fa-envelope me-2"></i>
                            {contact.email}
                        </p>
                    </div>
                    <div className="col-md-2 text-end">
                        <button
                            className="btn btn-outline-primary btn-sm me-2"
                            onClick={handleEdit}
                            title="Editar"
                        >
                            <i className="fas fa-pencil-alt"></i>
                        </button>
                        <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => onDelete(contact)}
                            title="Eliminar"
                        >
                            <i className="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

ContactCard.propTypes = {
    contact: PropTypes.shape({
        id: PropTypes.number.isRequired,
        name: PropTypes.string.isRequired,
        email: PropTypes.string.isRequired,
        phone: PropTypes.string.isRequired,
        address: PropTypes.string.isRequired,
        image_url: PropTypes.string
    }).isRequired,
    onDelete: PropTypes.func.isRequired
};

export default ContactCard;
