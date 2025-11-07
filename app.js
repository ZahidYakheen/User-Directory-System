const { useState, useEffect } = React;

// SearchBar Component
const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="search-container">
      <input
        type="text"
        className="search-input"
        placeholder="Search users by name..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search users"
      />
    </div>
  );
};

// UserCard Component
const UserCard = ({ user, onViewDetails }) => {
  return (
    <div className="user-card">
      <h3>{user.name}</h3>
      <p>
        <strong>Email:</strong>
        <span>{user.email}</span>
      </p>
      <p>
        <strong>Company:</strong>
        <span>{user.company.name}</span>
      </p>
      <button
        className="view-details-btn"
        onClick={() => onViewDetails(user)}
        aria-label={`View details for ${user.name}`}
      >
        View Details
      </button>
    </div>
  );
};

// UserDetailsModal Component
const UserDetailsModal = ({ user, onClose }) => {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!user) return null;

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content" role="dialog" aria-labelledby="modal-title" aria-modal="true">
        <div className="modal-header">
          <h2 id="modal-title">{user.name}</h2>
          <button
            className="close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>
        <div className="modal-body">
          <div className="detail-section">
            <h3>Personal Information</h3>
            <div className="detail-item">
              <span className="detail-label">Full Name:</span>
              <span className="detail-value">{user.name}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Username:</span>
              <span className="detail-value">{user.username}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Email:</span>
              <span className="detail-value">
                <a href={`mailto:${user.email}`} target="_blank" rel="noopener noreferrer">
                  {user.email}
                </a>
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Phone:</span>
              <span className="detail-value">
                <a href={`tel:${user.phone}`}>{user.phone}</a>
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Website:</span>
              <span className="detail-value">
                <a href={`https://${user.website}`} target="_blank" rel="noopener noreferrer">
                  {user.website}
                </a>
              </span>
            </div>
          </div>

          <div className="detail-section">
            <h3>Address</h3>
            <div className="detail-item">
              <span className="detail-label">Street:</span>
              <span className="detail-value">{user.address.street}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Suite:</span>
              <span className="detail-value">{user.address.suite}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">City:</span>
              <span className="detail-value">{user.address.city}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Zipcode:</span>
              <span className="detail-value">{user.address.zipcode}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Coordinates:</span>
              <span className="detail-value">
                Lat: {user.address.geo.lat}, Lng: {user.address.geo.lng}
              </span>
            </div>
          </div>

          <div className="detail-section">
            <h3>Company</h3>
            <div className="detail-item">
              <span className="detail-label">Name:</span>
              <span className="detail-value">{user.company.name}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Catch Phrase:</span>
              <span className="detail-value">{user.company.catchPhrase}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Business:</span>
              <span className="detail-value">{user.company.bs}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch users from API
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        if (!response.ok) {
          throw new Error('Failed to fetch users');
        }
        
        const data = await response.json();
        setUsers(data);
        setFilteredUsers(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Filter users based on search term
  useEffect(() => {
    const filtered = users.filter((user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredUsers(filtered);
  }, [searchTerm, users]);

  const handleSearchChange = (value) => {
    setSearchTerm(value);
  };

  const handleViewDetails = (user) => {
    setSelectedUser(user);
  };

  const handleCloseModal = () => {
    setSelectedUser(null);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>User Directory</h1>
        <p>Browse and search through our user database</p>
      </header>

      <main className="main-content">
        {loading ? (
          <div className="loading">
            <div className="spinner" role="status" aria-label="Loading"></div>
            <p>Loading users...</p>
          </div>
        ) : error ? (
          <div className="error" role="alert">
            <p>Error: {error}</p>
            <p>Please try again later.</p>
          </div>
        ) : (
          <>
            <SearchBar searchTerm={searchTerm} onSearchChange={handleSearchChange} />
            
            {filteredUsers.length === 0 ? (
              <div className="no-results">
                <p>No users found matching "{searchTerm}"</p>
              </div>
            ) : (
              <div className="user-grid">
                {filteredUsers.map((user) => (
                  <UserCard
                    key={user.id}
                    user={user}
                    onViewDetails={handleViewDetails}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      <footer className="footer">
        <p>User Directory Application - Brokod Software Engineer Intern Assignment</p>
        <p>Built with React and JSONPlaceholder API</p>
        <p>
          Data source:{' '}
          <a href="https://jsonplaceholder.typicode.com" target="_blank" rel="noopener noreferrer">
            JSONPlaceholder
          </a>
        </p>
      </footer>

      {selectedUser && (
        <UserDetailsModal user={selectedUser} onClose={handleCloseModal} />
      )}
    </div>
  );
};

// Render the app
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);