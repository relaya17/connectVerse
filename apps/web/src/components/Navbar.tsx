import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { MessageSquare, Scale, User, LogOut } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuthStore();

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-primary-600">
            <Scale className="w-6 h-6" />
            <span>ConnectVerse</span>
          </Link>

          <div className="flex items-center gap-6">
            <Link to="/lawyers" className="text-gray-700 hover:text-primary-600 transition">
              עורכי דין
            </Link>

            {user ? (
              <>
                {user.role === 'lawyer' && (
                  <Link
                    to="/dashboard"
                    className="text-gray-700 hover:text-primary-600 transition"
                  >
                    לוח בקרה
                  </Link>
                )}
                <Link
                  to="/conversations"
                  className="text-gray-700 hover:text-primary-600 transition flex items-center gap-1"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>הודעות</span>
                </Link>
                <Link
                  to="/profile"
                  className="text-gray-700 hover:text-primary-600 transition flex items-center gap-1"
                >
                  <User className="w-5 h-5" />
                  <span>{user.name}</span>
                </Link>
                <button
                  onClick={logout}
                  className="text-gray-700 hover:text-red-600 transition flex items-center gap-1"
                >
                  <LogOut className="w-5 h-5" />
                  <span>יציאה</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-700 hover:text-primary-600 transition">
                  התחברות
                </Link>
                <Link to="/register" className="btn btn-primary">
                  הרשמה
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

