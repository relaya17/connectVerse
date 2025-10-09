import { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';
import { getSocket } from '../lib/socket';
import { useAuthStore } from '../store/authStore';
import { Send, Paperclip } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { he } from 'date-fns/locale';

export default function ChatPage() {
  const { id } = useParams();
  const { user } = useAuthStore();
  const [message, setMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();

  // Fetch conversation
  const { data: conversation } = useQuery({
    queryKey: ['conversation', id],
    queryFn: async () => {
      const response = await api.get(`/conversations/${id}/messages`);
      return response.data.data;
    },
  });

  // Fetch messages
  const { data: messages } = useQuery({
    queryKey: ['messages', id],
    queryFn: async () => {
      const response = await api.get(`/conversations/${id}/messages`);
      return response.data.data;
    },
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async (content: string) => {
      const response = await api.post(`/conversations/${id}/messages`, {
        type: 'text',
        content,
      });
      return response.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['messages', id] });
      setMessage('');
    },
  });

  // Setup Socket.IO
  useEffect(() => {
    const socket = getSocket();

    socket.emit('join', { conversationId: id });

    socket.on('message:new', (data: any) => {
      if (data.message.conversationId === id) {
        queryClient.invalidateQueries({ queryKey: ['messages', id] });
      }
    });

    return () => {
      socket.off('message:new');
    };
  }, [id, queryClient]);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      sendMessageMutation.mutate(message);
    }
  };

  return (
    <div className="h-[calc(100vh-64px)] flex flex-col">
      <div className="bg-white border-b px-6 py-4">
        <h2 className="text-xl font-semibold">
          {conversation?.[0]?.from?.name || 'שיחה'}
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
        {messages?.map((msg: any) => {
          const isOwn = msg.from._id === user?._id;

          return (
            <div key={msg._id} className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-md px-4 py-2 rounded-lg ${
                  isOwn ? 'bg-primary-600 text-white' : 'bg-white text-gray-900'
                }`}
              >
                <p>{msg.content}</p>
                <p
                  className={`text-xs mt-1 ${
                    isOwn ? 'text-primary-100' : 'text-gray-500'
                  }`}
                >
                  {formatDistanceToNow(new Date(msg.createdAt), {
                    addSuffix: true,
                    locale: he,
                  })}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="bg-white border-t px-6 py-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="text-gray-500 hover:text-gray-700 p-2"
          >
            <Paperclip className="w-5 h-5" />
          </button>
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="הקלד הודעה..."
            className="flex-1 input"
          />
          <button
            type="submit"
            disabled={!message.trim() || sendMessageMutation.isPending}
            className="btn btn-primary"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
}

