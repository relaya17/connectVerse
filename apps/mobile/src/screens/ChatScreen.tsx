import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useRoute } from '@react-navigation/native';
import { formatDistanceToNow } from 'date-fns';
import { he } from 'date-fns/locale';
import { api } from '../lib/api';
import { useAuthStore } from '../store/authStore';

export default function ChatScreen() {
  const route = useRoute();
  const { user } = useAuthStore();
  const { id } = route.params as { id: string };
  const [message, setMessage] = useState('');
  const flatListRef = useRef<FlatList>(null);
  const queryClient = useQueryClient();

  const { data: messages } = useQuery({
    queryKey: ['messages', id],
    queryFn: async () => {
      const response = await api.get(`/conversations/${id}/messages`);
      return response.data.data;
    },
  });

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

  useEffect(() => {
    if (messages && messages.length > 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages]);

  const handleSend = () => {
    if (message.trim()) {
      sendMessageMutation.mutate(message);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <FlatList
        ref={flatListRef}
        data={messages || []}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.messagesList}
        renderItem={({ item }) => {
          const isOwn = item.from._id === user?._id;

          return (
            <View style={[styles.messageContainer, isOwn ? styles.ownMessage : styles.otherMessage]}>
              <View
                style={[
                  styles.messageBubble,
                  isOwn ? styles.ownBubble : styles.otherBubble,
                ]}
              >
                <Text style={[styles.messageText, isOwn && styles.ownMessageText]}>
                  {item.content}
                </Text>
                <Text style={[styles.messageTime, isOwn && styles.ownMessageTime]}>
                  {formatDistanceToNow(new Date(item.createdAt), {
                    addSuffix: true,
                    locale: he,
                  })}
                </Text>
              </View>
            </View>
          );
        }}
      />

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={message}
          onChangeText={setMessage}
          placeholder="הקלד הודעה..."
          textAlign="right"
          multiline
        />
        <TouchableOpacity
          style={[styles.sendButton, !message.trim() && styles.sendButtonDisabled]}
          onPress={handleSend}
          disabled={!message.trim() || sendMessageMutation.isPending}
        >
          <Text style={styles.sendButtonText}>שלח</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  messagesList: {
    padding: 15,
  },
  messageContainer: {
    marginBottom: 10,
  },
  ownMessage: {
    alignItems: 'flex-end',
  },
  otherMessage: {
    alignItems: 'flex-start',
  },
  messageBubble: {
    maxWidth: '75%',
    padding: 12,
    borderRadius: 15,
  },
  ownBubble: {
    backgroundColor: '#0ea5e9',
  },
  otherBubble: {
    backgroundColor: '#ffffff',
  },
  messageText: {
    fontSize: 16,
    color: '#1f2937',
  },
  ownMessageText: {
    color: '#ffffff',
  },
  messageTime: {
    fontSize: 11,
    color: '#6b7280',
    marginTop: 5,
  },
  ownMessageTime: {
    color: '#e0f2fe',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 10,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  input: {
    flex: 1,
    backgroundColor: '#f9fafb',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    maxHeight: 100,
    marginLeft: 10,
  },
  sendButton: {
    backgroundColor: '#0ea5e9',
    borderRadius: 20,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: '#94a3b8',
  },
  sendButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
});

