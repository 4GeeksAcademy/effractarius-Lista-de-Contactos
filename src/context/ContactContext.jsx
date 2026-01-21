import { createContext, useState, useEffect } from 'react';
import PropTypes from 'prop-types';

export const ContactContext = createContext();

const API_BASE_URL = 'https://playground.4geeks.com/contact';
const AGENDA_SLUG = 'my_agenda';

export const ContactProvider = ({ children }) => {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Initialize agenda and load contacts
    useEffect(() => {
        initializeAgenda();
    }, []);

    const initializeAgenda = async () => {
        try {
            setLoading(true);
            // Try to get the agenda
            const response = await fetch(`${API_BASE_URL}/agendas/${AGENDA_SLUG}`);

            if (response.status === 404) {
                // Create agenda if it doesn't exist
                await fetch(`${API_BASE_URL}/agendas/${AGENDA_SLUG}`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' }
                });
            }

            // Load contacts
            await loadContacts();
        } catch (err) {
            setError('Error initializing agenda: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    const loadContacts = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await fetch(`${API_BASE_URL}/agendas/${AGENDA_SLUG}/contacts`);

            if (!response.ok) {
                throw new Error('Failed to load contacts');
            }

            const data = await response.json();
            setContacts(data.contacts || []);
        } catch (err) {
            setError('Error loading contacts: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    const createContact = async (contactData) => {
        try {
            setLoading(true);
            setError(null);
            const response = await fetch(`${API_BASE_URL}/agendas/${AGENDA_SLUG}/contacts`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(contactData)
            });

            if (!response.ok) {
                throw new Error('Failed to create contact');
            }

            await loadContacts();
            return true;
        } catch (err) {
            setError('Error creating contact: ' + err.message);
            return false;
        } finally {
            setLoading(false);
        }
    };

    const updateContact = async (id, contactData) => {
        try {
            setLoading(true);
            setError(null);
            const response = await fetch(`${API_BASE_URL}/agendas/${AGENDA_SLUG}/contacts/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(contactData)
            });

            if (!response.ok) {
                throw new Error('Failed to update contact');
            }

            await loadContacts();
            return true;
        } catch (err) {
            setError('Error updating contact: ' + err.message);
            return false;
        } finally {
            setLoading(false);
        }
    };

    const deleteContact = async (id) => {
        try {
            setLoading(true);
            setError(null);
            const response = await fetch(`${API_BASE_URL}/agendas/${AGENDA_SLUG}/contacts/${id}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                throw new Error('Failed to delete contact');
            }

            await loadContacts();
            return true;
        } catch (err) {
            setError('Error deleting contact: ' + err.message);
            return false;
        } finally {
            setLoading(false);
        }
    };

    const getContactById = (id) => {
        return contacts.find(contact => contact.id === parseInt(id));
    };

    const value = {
        contacts,
        loading,
        error,
        createContact,
        updateContact,
        deleteContact,
        getContactById,
        loadContacts
    };

    return (
        <ContactContext.Provider value={value}>
            {children}
        </ContactContext.Provider>
    );
};

ContactProvider.propTypes = {
    children: PropTypes.node.isRequired
};
