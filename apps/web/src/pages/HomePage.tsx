import { Link, Navigate } from 'react-router-dom';
import { Search, MessageSquare, Shield, Clock } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export default function HomePage() {
  const { user } = useAuthStore();

  // If user is logged in, redirect to appropriate page
  if (user) {
    return <Navigate to={user.role === 'lawyer' ? '/dashboard' : '/lawyers'} replace />;
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-l from-primary-600 to-primary-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">מצא את עורך הדין המתאים לך</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            פלטפורמה מתקדמת להתאמה בין לקוחות לעורכי דין בהתאם לתחום ההתמחות, מחיר ואזור
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/login" className="btn bg-white text-primary-600 hover:bg-gray-100">
              התחבר
            </Link>
            <Link to="/register" className="btn btn-outline border-white text-white hover:bg-white/10">
              הירשם
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">למה לבחור ב-ConnectVerse?</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">חיפוש מתקדם</h3>
              <p className="text-gray-600">
                מצא עורך דין לפי תחום התמחות, מחיר, אזור ודירוג
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">תקשורת בזמן אמת</h3>
              <p className="text-gray-600">
                צ׳אט מאובטח ושליחת מסמכים ישירות דרך המערכת
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">אבטחה מלאה</h3>
              <p className="text-gray-600">
                כל התקשורת מוצפנת ומאובטחת לפי תקני האבטחה הגבוהים ביותר
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">זמינות 24/7</h3>
              <p className="text-gray-600">
                שלח בקשה בכל שעה והמערכת תתאים לך את עורך הדין המתאים
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">מוכן להתחיל?</h2>
          <p className="text-xl text-gray-600 mb-8">
            הצטרף אלינו היום ומצא את עורך הדין המושלם עבורך
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/login" className="btn btn-primary text-lg">
              התחבר עכשיו
            </Link>
            <Link to="/register" className="btn btn-secondary text-lg">
              הירשם בחינם
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

