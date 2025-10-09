import { useQuery } from '@tanstack/react-query';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import { useAuthStore } from '../store/authStore';
import { MapPin, Star, Clock, DollarSign, MessageSquare } from 'lucide-react';

export default function LawyerProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const { data: lawyer, isLoading } = useQuery({
    queryKey: ['lawyer', id],
    queryFn: async () => {
      const response = await api.get(`/lawyers/${id}`);
      return response.data.data;
    },
  });

  const handleStartConversation = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      const response = await api.post('/conversations', {
        clientId: user._id,
        lawyerId: lawyer.userId._id,
      });

      navigate(`/conversations/${response.data.data._id}`);
    } catch (error) {
      console.error('Failed to start conversation:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="card mb-8">
          <div className="flex items-start gap-6">
            <img
              src={lawyer.userId?.avatarUrl || 'https://via.placeholder.com/150'}
              alt={lawyer.userId?.name}
              className="w-32 h-32 rounded-full object-cover"
            />
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-2">{lawyer.userId?.name}</h1>
              <div className="flex items-center gap-1 text-yellow-500 mb-4">
                <Star className="w-5 h-5 fill-current" />
                <span className="text-lg font-semibold">{lawyer.rating?.toFixed(1) || '0.0'}</span>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {lawyer.specialties?.map((spec: string) => (
                  <span key={spec} className="bg-primary-100 text-primary-700 px-4 py-2 rounded-full">
                    {spec}
                  </span>
                ))}
              </div>

              <button
                onClick={handleStartConversation}
                className="btn btn-primary flex items-center gap-2"
              >
                <MessageSquare className="w-5 h-5" />
                <span>שלח הודעה</span>
              </button>
            </div>
          </div>
        </div>

        {/* About */}
        <div className="card mb-8">
          <h2 className="text-2xl font-bold mb-4">אודות</h2>
          <p className="text-gray-700 whitespace-pre-line">{lawyer.bio}</p>
        </div>

        {/* Details */}
        <div className="card mb-8">
          <h2 className="text-2xl font-bold mb-4">פרטים</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <DollarSign className="w-5 h-5 text-gray-500" />
              <div>
                <p className="font-medium">תעריפים</p>
                <p className="text-gray-600">
                  ₪{lawyer.rates?.hourly || 'N/A'} לשעה | ₪{lawyer.rates?.consultation || 'N/A'}{' '}
                  לייעוץ
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-gray-500" />
              <div>
                <p className="font-medium">אזורי שירות</p>
                <p className="text-gray-600">{lawyer.regionsServed?.join(', ') || 'לא צוין'}</p>
              </div>
            </div>

            {lawyer.availability && lawyer.availability.length > 0 && (
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gray-500 mt-1" />
                <div>
                  <p className="font-medium mb-2">זמינות</p>
                  <div className="space-y-1">
                    {lawyer.availability.map((slot: any, idx: number) => (
                      <p key={idx} className="text-gray-600">
                        {slot.day}: {slot.from} - {slot.to}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Certifications */}
        {lawyer.certifications && lawyer.certifications.length > 0 && (
          <div className="card">
            <h2 className="text-2xl font-bold mb-4">אישורים</h2>
            <ul className="list-disc list-inside space-y-2">
              {lawyer.certifications.map((cert: string, idx: number) => (
                <li key={idx} className="text-gray-700">
                  {cert}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

