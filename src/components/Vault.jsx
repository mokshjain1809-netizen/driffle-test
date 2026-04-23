import { useState, useRef } from 'react';

export default function Vault({ onLock }) {
  const [activeTab, setActiveTab] = useState('notes');
  
  // --- Notes State ---
  const [notes, setNotes] = useState([
    { id: 1, text: "Project Tahiti is a go. Do not tell Stark." },
    { id: 2, text: "Vibranium shipment arriving Tuesday." }
  ]);
  const [newNote, setNewNote] = useState('');

  // --- Passwords State ---
  const [passwords, setPasswords] = useState([
    { id: 1, title: "STARK TOWER WIFI", value: "IronManRules123" },
    { id: 2, title: "QUINJET ACCESS", value: "AvengerPrime_99" }
  ]);
  const [newPwdTitle, setNewPwdTitle] = useState('');
  const [newPwdValue, setNewPwdValue] = useState('');

  // --- Files State ---
  const [files, setFiles] = useState([]);
  const fileInputRef = useRef(null);

  // --- Handlers ---
  const addNote = (e) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    setNotes([...notes, { id: Date.now(), text: newNote }]);
    setNewNote('');
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  const addPassword = (e) => {
    e.preventDefault();
    if (!newPwdTitle.trim() || !newPwdValue.trim()) return;
    setPasswords([...passwords, { id: Date.now(), title: newPwdTitle, value: newPwdValue }]);
    setNewPwdTitle('');
    setNewPwdValue('');
  };

  const deletePassword = (id) => {
    setPasswords(passwords.filter(p => p.id !== id));
  };

  const handleFileUpload = (e) => {
    const selectedFiles = Array.from(e.target.files);
    if (selectedFiles.length === 0) return;

    const newFiles = selectedFiles.map(file => {
      const isImage = file.type.startsWith('image/');
      return {
        id: Date.now() + Math.random(),
        name: file.name,
        type: file.type,
        isImage,
        url: isImage ? URL.createObjectURL(file) : null
      };
    });

    setFiles([...files, ...newFiles]);
  };

  const triggerFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <div className="vault-container">
      <header className="vault-header">
        <h2>S.H.I.E.L.D. SECURE VAULT</h2>
        <button className="lock-btn" onClick={onLock}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
          </svg>
          LOCK
        </button>
      </header>

      <div className="vault-tabs">
        <button 
          className={`vault-tab ${activeTab === 'notes' ? 'active' : ''}`}
          onClick={() => setActiveTab('notes')}
        >
          NOTES
        </button>
        <button 
          className={`vault-tab ${activeTab === 'passwords' ? 'active' : ''}`}
          onClick={() => setActiveTab('passwords')}
        >
          PASSWORDS
        </button>
        <button 
          className={`vault-tab ${activeTab === 'files' ? 'active' : ''}`}
          onClick={() => setActiveTab('files')}
        >
          FILES
        </button>
      </div>

      <div className="vault-content">
        {activeTab === 'notes' && (
          <>
            <div className="notes-list">
              {notes.length === 0 ? (
                <p className="empty-state">No secure notes found in database.</p>
              ) : (
                notes.map(note => (
                  <div key={note.id} className="note-card">
                    <p>{note.text}</p>
                    <button className="delete-btn" onClick={() => deleteNote(note.id)}>
                      &times;
                    </button>
                  </div>
                ))
              )}
            </div>
            <form onSubmit={addNote} className="note-form">
              <input 
                type="text" 
                value={newNote} 
                onChange={(e) => setNewNote(e.target.value)} 
                placeholder="Enter classified data..."
              />
              <button type="submit">ENCRYPT</button>
            </form>
          </>
        )}

        {activeTab === 'passwords' && (
          <>
            <div className="notes-list" style={{ marginBottom: '16px' }}>
              {passwords.length === 0 ? (
                <p className="empty-state">No passwords saved.</p>
              ) : (
                <div className="mockup-grid">
                  {passwords.map(pwd => (
                    <div key={pwd.id} className="mockup-item" style={{ position: 'relative' }}>
                      <span className="mockup-title">{pwd.title}</span>
                      <span className="mockup-value">{pwd.value}</span>
                      <button 
                        className="delete-btn" 
                        style={{ position: 'absolute', top: '10px', right: '10px', fontSize: '1.2rem' }}
                        onClick={() => deletePassword(pwd.id)}
                      >
                        &times;
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <form onSubmit={addPassword} className="note-form" style={{ marginTop: 'auto' }}>
              <input 
                type="text" 
                value={newPwdTitle} 
                onChange={(e) => setNewPwdTitle(e.target.value)} 
                placeholder="Title (e.g. WiFi)"
                style={{ flex: '0.6' }}
              />
              <input 
                type="text" 
                value={newPwdValue} 
                onChange={(e) => setNewPwdValue(e.target.value)} 
                placeholder="Password"
              />
              <button type="submit">ADD</button>
            </form>
          </>
        )}

        {activeTab === 'files' && (
          <>
            <div className="gallery-grid" style={{ marginBottom: '20px' }}>
              {files.length === 0 ? (
                <p className="empty-state" style={{ gridColumn: 'span 3' }}>No files uploaded yet.</p>
              ) : (
                files.map(file => (
                  <div key={file.id} className="gallery-item" title={file.name}>
                    {file.isImage ? (
                      <img 
                        src={file.url} 
                        alt={file.name} 
                        style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px' }} 
                      />
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <span style={{ fontSize: '2rem' }}>📄</span>
                        <span style={{ fontSize: '0.6rem', marginTop: '4px', maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {file.name}
                        </span>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
            
            <input 
              type="file" 
              multiple 
              accept="image/*, .pdf, .txt, .doc, .zip" 
              ref={fileInputRef} 
              style={{ display: 'none' }} 
              onChange={handleFileUpload}
            />
            
            <button 
              onClick={triggerFileInput}
              style={{ 
                marginTop: 'auto', 
                background: '#3b82f6', 
                color: 'white', 
                border: 'none', 
                padding: '16px', 
                borderRadius: '8px',
                fontFamily: 'Oswald',
                fontSize: '1.2rem',
                cursor: 'pointer',
                letterSpacing: '1px'
              }}
            >
              UPLOAD FROM DEVICE
            </button>
          </>
        )}
      </div>
    </div>
  );
}
