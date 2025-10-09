import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { useNavigation } from '@react-navigation/native';
import { formatDistanceToNow } from 'date-fns';
import { he } from 'date-fns/locale';
import { api } from '../lib/api';
import { useAuthStore } from '../store/authStore';

export default function ConversationsScreen() {
  const navigation = useNavigation();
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
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#0ea5e9" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={conversations || []}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => {
          const otherUser = item.participants.find((p: any) => p._id !== user?._id);

          return (
            <TouchableOpacity
              style={styles.card}
              onPress={() => navigation.navigate('Chat' as never, { id: item._id } as never)}
            >
              <View style={styles.content}>
                <Text style={styles.name}>{otherUser?.name}</Text>
                <Text style={styles.message} numberOfLines={1}>
                  {item.lastMessage || 'אין הודעות'}
                </Text>
              </View>
              <Text style={styles.time}>
                {formatDistanceToNow(new Date(item.updatedAt), {
                  addSuffix: true,
                  locale: he,
                })}
              </Text>
            </TouchableOpacity>
          );
        }}
        ListEmptyComponent={
          <View style={styles.centerContainer}>
            <Text style={styles.emptyText}>אין שיחות פעילות</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
  },
  message: {
    fontSize: 14,
    color: '#6b7280',
  },
  time: {
    fontSize: 12,
    color: '#9ca3af',
  },
  emptyText: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
});

