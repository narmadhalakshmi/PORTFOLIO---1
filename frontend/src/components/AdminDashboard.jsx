import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedContact, setSelectedContact] = useState(null);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:8081/api/contacts');
      setContacts(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch contacts: ' + (err.response?.data?.message || err.message));
      console.error('Error fetching contacts:', err);
    } finally {
      setLoading(false);
    }
  };

  const deleteContact = async (id) => {
    if (!window.confirm('Are you sure you want to delete this contact?')) return;

    try {
      await axios.delete(`http://localhost:8081/api/contacts/${id}`);
      setContacts(contacts.filter(c => c.id !== id));
      setSelectedContact(null);
      alert('Contact deleted successfully!');
    } catch (err) {
      alert('Failed to delete contact: ' + (err.response?.data?.message || err.message));
    }
  };

  const exportToCSV = () => {
    if (contacts.length === 0) {
      alert('No contacts to export');
      return;
    }

    const headers = ['ID', 'Name', 'Email', 'Message', 'Created At'];
    const rows = contacts.map(c => [
      c.id,
      `"${c.name}"`,
      c.email,
      `"${c.message}"`,
      c.createdAt
    ]);

    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `contacts-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  if (loading) return <div className="admin-container"><p>Loading contacts...</p></div>;

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>📊 Admin Dashboard - Contact Management</h1>
        <div className="admin-actions">
          <button onClick={fetchContacts} className="btn-refresh">🔄 Refresh</button>
          <button onClick={exportToCSV} className="btn-export">📥 Export to CSV</button>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="stats">
        <div className="stat-card">
          <h3>Total Contacts</h3>
          <p className="stat-number">{contacts.length}</p>
        </div>
      </div>

      <div className="contacts-section">
        <h2>All Contacts</h2>
        {contacts.length === 0 ? (
          <p className="no-data">No contacts yet.</p>
        ) : (
          <div className="contacts-grid">
            {contacts.map(contact => (
              <div
                key={contact.id}
                className={`contact-card ${selectedContact?.id === contact.id ? 'selected' : ''}`}
                onClick={() => setSelectedContact(contact)}
              >
                <div className="contact-header">
                  <h3>{contact.name}</h3>
                  <button
                    className="btn-delete"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteContact(contact.id);
                    }}
                  >
                    🗑️
                  </button>
                </div>
                <p><strong>Email:</strong> {contact.email}</p>
                <p><strong>Message:</strong> {contact.message}</p>
                <p><small>{new Date(contact.createdAt).toLocaleString()}</small></p>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedContact && (
        <div className="contact-detail">
          <h2>Contact Details</h2>
          <div className="detail-content">
            <p><strong>ID:</strong> {selectedContact.id}</p>
            <p><strong>Name:</strong> {selectedContact.name}</p>
            <p><strong>Email:</strong> {selectedContact.email}</p>
            <p><strong>Message:</strong></p>
            <p className="message-text">{selectedContact.message}</p>
            <p><strong>Submitted:</strong> {new Date(selectedContact.createdAt).toLocaleString()}</p>
            <button
              onClick={() => deleteContact(selectedContact.id)}
              className="btn-delete-large"
            >
              Delete Contact
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
