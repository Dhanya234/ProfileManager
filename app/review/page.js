'use client';
import { useState } from 'react';
import { useProfile } from '../context/ProfileContext';
import { useRouter } from 'next/navigation';

export default function ReviewProfile() {
  const { profile, dispatch } = useProfile();
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(profile);

  const handleSave = () => {
    dispatch({ type: 'UPDATE_PROFILE', payload: formData });
    setIsEditing(false);
  };

  const handleFinalize = () => {
    dispatch({ type: 'UPDATE_PROFILE', payload: formData });
    router.push('/final');
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-2xl font-semibold mb-6 text-purple-600">Review Your Profile</h2>
      
      {!isEditing ? (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2 text-indigo-700">Name</label>
            <p className="p-3 bg-gray-50 text-black rounded-lg">{profile.name}</p>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2 text-indigo-700">Email</label>
            <p className="p-3 bg-gray-50 text-black rounded-lg">{profile.email}</p>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2 text-indigo-700">Bio</label>
            <p className="p-3 bg-gray-50 text-black  rounded-lg">{profile.bio}</p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => setIsEditing(true)}
              className="flex-1 bg-gray-500 text-white py-3 rounded-lg hover:bg-gray-600"
            >
              Edit Profile
            </button>
            <button
              onClick={handleFinalize}
              className="flex-1 bg-green-500 text-white py-3 rounded-lg hover:bg-green-600"
            >
              Finalize Profile
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2 text-indigo-700">Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full p-3 border rounded-lg"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2 text-indigo-700">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full p-3 border rounded-lg"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2 text-indigo-700">Bio</label>
            <textarea
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className="w-full p-3 border rounded-lg h-24"
            />
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => setIsEditing(false)}
              className="flex-1 bg-gray-500 text-white py-3 rounded-lg hover:bg-gray-600"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex-1 bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600"
            >
              Save Changes
            </button>
          </div>
        </div>
      )}
    </div>
  );
}