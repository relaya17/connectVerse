import { useAuthStore } from '../store/authStore';

export default function ProfilePage() {
  const { user } = useAuthStore();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">הפרופיל שלי</h1>

      <div className="max-w-2xl mx-auto">
        <div className="card mb-6">
          <div className="flex items-center gap-6 mb-6">
            <img
              src={user?.avatarUrl || 'https://via.placeholder.com/100'}
              alt={user?.name}
              className="w-24 h-24 rounded-full object-cover"
            />
            <div>
              <h2 className="text-2xl font-bold">{user?.name}</h2>
              <p className="text-gray-600">{user?.email}</p>
              <span className="inline-block bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm mt-2">
                {user?.role === 'lawyer' ? 'עורך דין' : 'לקוח'}
              </span>
            </div>
          </div>

          <button className="btn btn-primary">ערוך פרופיל</button>
        </div>

        <div className="card">
          <h3 className="text-xl font-bold mb-4">הגדרות</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span>התראות</span>
              <input type="checkbox" defaultChecked className="w-5 h-5" />
            </div>
            <div className="flex items-center justify-between">
              <span>שפה</span>
              <select className="input w-32">
                <option>עברית</option>
                <option>English</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

