import { useAuthStore } from '../store/authStore';

export default function DashboardPage() {
  const { user } = useAuthStore();

  if (user?.role !== 'lawyer') {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="card text-center">
          <p className="text-xl">עמוד זה זמין רק לעורכי דין</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">לוח בקרה</h1>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-600 mb-2">פניות חדשות</h3>
          <p className="text-4xl font-bold text-primary-600">12</p>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-600 mb-2">שיחות פעילות</h3>
          <p className="text-4xl font-bold text-primary-600">5</p>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-600 mb-2">דירוג ממוצע</h3>
          <p className="text-4xl font-bold text-primary-600">4.8</p>
        </div>
      </div>

      <div className="card">
        <h2 className="text-2xl font-bold mb-4">בקשות אחרונות</h2>
        <p className="text-gray-600">אין בקשות חדשות כרגע</p>
      </div>
    </div>
  );
}

