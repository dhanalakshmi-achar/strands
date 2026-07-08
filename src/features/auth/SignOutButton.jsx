import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { LogOut } from 'lucide-react';
import './Auth.css';

export default function SignOutButton() {
  const { signOutUser } = useContext(AuthContext);

  return (
    <button onClick={signOutUser} className="structural-logout-button">
      <LogOut size={16} />
      <span>Disconnect Session</span>
    </button>
  );
}
