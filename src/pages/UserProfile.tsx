import React, { useState } from 'react';
import { theme } from '../styles/theme';

const initialUser = {
  firstName: '',
  lastName: '',
  email: '',
  jobTitle: '',
  mobile: '',
  role: 'ADMIN',
  avatar: '', // Use a placeholder if no avatar
};

const isProfileIncomplete = (user: typeof initialUser) => {
  return !user.firstName || !user.lastName || !user.email || !user.mobile;
};

const UserProfile: React.FC = () => {
  const [user, setUser] = useState(initialUser);
  const [editMode, setEditMode] = useState(false);
  const [tempUser, setTempUser] = useState(user);

  const handleEdit = () => {
    setTempUser(user);
    setEditMode(true);
  };

  const handleCancel = () => {
    setEditMode(false);
  };

  const handleSave = () => {
    setUser(tempUser);
    setEditMode(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTempUser({ ...tempUser, [e.target.name]: e.target.value });
  };

  return (
    <div style={{ maxWidth: 480, margin: '40px auto', padding: '0 16px' }}>
      {/* Warning for incomplete profile */}
      {isProfileIncomplete(user) && (
        <div style={{ background: '#fff3cd', color: '#856404', border: '1px solid #ffeeba', borderRadius: 8, padding: 12, marginBottom: 24, fontWeight: 500 }}>
          Your profile is incomplete. Kindly complete your profile to use all features.
        </div>
      )}
      {/* Profile Card */}
      <div style={{ background: theme.colors.surface, borderRadius: 16, boxShadow: theme.boxShadow, padding: 24, display: 'flex', alignItems: 'center', gap: 20, marginBottom: 24 }}>
        <div style={{ width: 64, height: 64, borderRadius: '50%', background: theme.colors.primaryLight, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36 }}>
          {user.avatar ? <img src={user.avatar} alt="avatar" style={{ width: '100%', height: '100%', borderRadius: '50%' }} /> : <span role="img" aria-label="avatar">👤</span>}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 24, fontWeight: 600, color: theme.colors.primary }}>{user.firstName || 'First Name'} {user.lastName || 'Last Name'}</div>
          <div style={{ marginTop: 4 }}>
            <span style={{ background: theme.colors.primary, color: theme.colors.textLight, borderRadius: 6, padding: '2px 10px', fontSize: 13, fontWeight: 600 }}>{user.role}</span>
          </div>
        </div>
      </div>

      {/* Personal Info Card */}
      <div style={{ background: theme.colors.surface, borderRadius: 16, boxShadow: theme.boxShadow, padding: 24, marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div style={{ fontWeight: 600, fontSize: 18, color: theme.colors.primary }}>Personal Information</div>
          {!editMode ? (
            <a href="#" onClick={e => { e.preventDefault(); handleEdit(); }} style={{ color: theme.colors.primary, fontWeight: 500, textDecoration: 'none', fontSize: 15 }}>Edit</a>
          ) : null}
        </div>
        <div style={{ color: theme.colors.textSecondary, fontSize: 14, marginBottom: 16 }}>
          Your information, as shown here, will be pre-populated across other products.
        </div>
        {!editMode ? (
          <>
            <div style={{ marginBottom: 8 }}><b>First Name</b>: <span style={{ color: theme.colors.text }}>{user.firstName || '-'}</span></div>
            <div style={{ marginBottom: 8 }}><b>Last Name</b>: <span style={{ color: theme.colors.text }}>{user.lastName || '-'}</span></div>
            <div style={{ marginBottom: 8 }}><b>Email Address</b>: <span style={{ color: theme.colors.text }}>{user.email || '-'}</span></div>
            <div style={{ marginBottom: 8 }}><b>Job Title</b>: <span style={{ color: theme.colors.text }}>{user.jobTitle || '-'}</span></div>
            <div style={{ marginBottom: 8 }}><b>Mobile Phone Number</b>: <span style={{ color: theme.colors.text }}>{user.mobile || '-'}</span></div>
          </>
        ) : (
          <>
            <div style={{ marginBottom: 8 }}>
              <b>First Name</b>: <input name="firstName" value={tempUser.firstName} onChange={handleChange} style={{ marginLeft: 8, padding: 4, borderRadius: 4, border: '1px solid #ccc' }} />
            </div>
            <div style={{ marginBottom: 8 }}>
              <b>Last Name</b>: <input name="lastName" value={tempUser.lastName} onChange={handleChange} style={{ marginLeft: 8, padding: 4, borderRadius: 4, border: '1px solid #ccc' }} />
            </div>
            <div style={{ marginBottom: 8 }}>
              <b>Email Address</b>: <input name="email" value={tempUser.email} onChange={handleChange} style={{ marginLeft: 8, padding: 4, borderRadius: 4, border: '1px solid #ccc' }} />
            </div>
            <div style={{ marginBottom: 8 }}>
              <b>Job Title</b>: <input name="jobTitle" value={tempUser.jobTitle} onChange={handleChange} style={{ marginLeft: 8, padding: 4, borderRadius: 4, border: '1px solid #ccc' }} />
            </div>
            <div style={{ marginBottom: 8 }}>
              <b>Mobile Phone Number</b>: <input name="mobile" value={tempUser.mobile} onChange={handleChange} style={{ marginLeft: 8, padding: 4, borderRadius: 4, border: '1px solid #ccc' }} />
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
              <button onClick={handleSave} style={{ background: theme.colors.primary, color: theme.colors.textLight, border: 'none', borderRadius: 6, padding: '6px 18px', fontWeight: 600, cursor: 'pointer' }}>Save</button>
              <button onClick={handleCancel} style={{ background: '#eee', color: theme.colors.text, border: 'none', borderRadius: 6, padding: '6px 18px', fontWeight: 600, cursor: 'pointer' }}>Cancel</button>
            </div>
          </>
        )}
      </div>

      {/* Profile Photo Section */}
      <div style={{ background: theme.colors.surface, borderRadius: 16, boxShadow: theme.boxShadow, padding: 24, marginBottom: 24 }}>
        <div style={{ fontWeight: 600, fontSize: 16, color: theme.colors.primary, marginBottom: 12 }}>Profile Photo</div>
        <div style={{ width: 64, height: 64, borderRadius: '50%', background: theme.colors.primaryLight, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36 }}>
          {user.avatar ? <img src={user.avatar} alt="avatar" style={{ width: '100%', height: '100%', borderRadius: '50%' }} /> : <span role="img" aria-label="avatar">👤</span>}
        </div>
      </div>

      {/* Password Section */}
      <div style={{ background: theme.colors.surface, borderRadius: 16, boxShadow: theme.boxShadow, padding: 24 }}>
        <div style={{ fontWeight: 600, fontSize: 16, color: theme.colors.primary, marginBottom: 12 }}>Passwords</div>
        <a href="#" style={{ color: theme.colors.primary, fontWeight: 500, textDecoration: 'underline', fontSize: 15 }}>
          Change Login Password
        </a>
      </div>
    </div>
  );
};

export default UserProfile; 