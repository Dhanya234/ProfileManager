'use client';
import { useState } from 'react';
import { useProfile } from './context/ProfileContext';
import { useRouter } from 'next/navigation';

export default function CreateProfile() {
  const { profile, dispatch } = useProfile();
  const router = useRouter();
  const [formData, setFormData] = useState(profile);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch({ type: 'UPDATE_PROFILE', payload: formData });
    router.push('/review');
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-2xl font-semibold mb-6 text-purple-600">Create Your Profile</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2 text-indigo-700">Name</label>
          <input 
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full p-3 border rounded-lg text-black"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 text-indigo-700">Email</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full p-3 border rounded-lg text-black "
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 text-indigo-700">Bio</label>
          <textarea
            value={formData.bio}
            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            className="w-full p-3 border rounded-lg h-24 text-black"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600"
        >
          Continue to Review
        </button>
      </form>
    </div>
  );
}
