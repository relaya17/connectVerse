import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';
import { useAuthStore } from '../store/authStore';
import { formatDistanceToNow } from 'date-fns';
import { he } from 'date-fns/locale';
import { MessageSquare } from 'lucide-react';

export default function ConversationsPage() {
  const { user } = useAuthStore();

  const { data: conversations, isLoading } = useQuery({
    queryKey: ['conversations'],
    queryFn: async () => {
      const response = await api.get('/conversations');
      return response.data.data;
    },
  });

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
      <h1 className="text-3xl font-bold mb-8">השיחות שלי</h1>

      {conversations?.length === 0 ? (
        <div className="card text-center py-12">
          <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-xl text-gray-600 mb-4">אין לך שיחות פעילות</p>
          <Link to="/lawyers" className="btn btn-primary">
            מצא עורך דין
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {conversations?.map((conversation: any) => {
            const otherUser = conversation.participants.find(
              (p: any) => p._id !== user?._id
            );

            return (
              <Link
                key={conversation._id}
                to={`/conversations/${conversation._id}`}
                className="card hover:shadow-lg transition-shadow flex items-center gap-4"
              >
                <img
                  src={otherUser?.avatarUrl || 'https://via.placeholder.com/60'}
                  alt={otherUser?.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h3 className="text-xl font-semibold">{otherUser?.name}</h3>
                  <p className="text-gray-600 line-clamp-1">{conversation.lastMessage || 'אין הודעות'}</p>
                </div>
                <div className="text-sm text-gray-500">
                  {formatDistanceToNow(new Date(conversation.updatedAt), {
                    addSuffix: true,
                    locale: he,
                  })}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

