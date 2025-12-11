'use client';
import { createContext, useContext, useReducer } from 'react';

const ProfileContext = createContext();

const profileReducer = (state, action) => {
  switch (action.type) {
    case 'UPDATE_PROFILE':
      return { ...state, ...action.payload };
    case 'RESET_PROFILE':
      return { name: '', email: '', bio: '' };
    default:
      return state;
  }
};

export const ProfileProvider = ({ children }) => {
  const [profile, dispatch] = useReducer(profileReducer, {
    name: '',
    email: '',
    bio: ''
  });

  return (
    <ProfileContext.Provider value={{ profile, dispatch }}>
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within ProfileProvider');
  }
  return context;
};