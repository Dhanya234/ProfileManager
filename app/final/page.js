'use client';
import { useProfile } from '../context/ProfileContext';
import { useRouter } from 'next/navigation';

export default function FinalProfile() {
  const { profile, dispatch } = useProfile();
  const router = useRouter();

  const handleReset = () => {
    dispatch({ type: 'RESET_PROFILE' });
    router.push('/');
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-2xl font-semibold mb-6 text-purple-600">Final Profile</h2>
      
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg mb-6">
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-indigo-700">Name</h3>
            <p className="text-purple-600">{profile.name}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-indigo-700">Email</h3>
            <p className="text-purple-600">{profile.email}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-indigo-700">Bio</h3>
            <p className="text-purple-600">{profile.bio}</p>
          </div>
        </div>
      </div>

      <div className="text-center">
        <p className="text-green-600 font-medium mb-4">✓ Profile completed successfully!</p>
        <button
          onClick={handleReset}
          className="bg-blue-500 text-black px-6 py-3 rounded-lg hover:bg-blue-600"
        >
          Create New Profile
        </button>
      </div>
    </div>
  );
}