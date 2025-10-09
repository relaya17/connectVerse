import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { useNavigation, useRoute } from '@react-navigation/native';
import { api } from '../lib/api';
import { useAuthStore } from '../store/authStore';

export default function LawyerProfileScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { user } = useAuthStore();
  const { id } = route.params as { id: string };

  const { data: lawyer, isLoading } = useQuery({
    queryKey: ['lawyer', id],
    queryFn: async () => {
      const response = await api.get(`/lawyers/${id}`);
      return response.data.data;
    },
  });

  const handleStartConversation = async () => {
    try {
      const response = await api.post('/conversations', {
        clientId: user?._id,
        lawyerId: lawyer.userId._id,
      });

      navigation.navigate('Chat' as never, { id: response.data.data._id } as never);
    } catch (error) {
      console.error('Failed to start conversation:', error);
    }
  };

  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#0ea5e9" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.name}>{lawyer.userId?.name}</Text>
        <Text style={styles.rating}>⭐ {lawyer.rating?.toFixed(1) || '0.0'}</Text>
      </View>

      <View style={styles.specialties}>
        {lawyer.specialties?.map((spec: string) => (
          <View key={spec} style={styles.tag}>
            <Text style={styles.tagText}>{spec}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleStartConversation}>
        <Text style={styles.buttonText}>שלח הודעה</Text>
      </TouchableOpacity>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>אודות</Text>
        <Text style={styles.bio}>{lawyer.bio}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>תעריפים</Text>
        <Text style={styles.detail}>₪{lawyer.rates?.hourly || 'N/A'} לשעה</Text>
        <Text style={styles.detail}>₪{lawyer.rates?.consultation || 'N/A'} לייעוץ</Text>
      </View>

      {lawyer.regionsServed && lawyer.regionsServed.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>אזורי שירות</Text>
          <Text style={styles.detail}>{lawyer.regionsServed.join(', ')}</Text>
        </View>
      )}
    </ScrollView>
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
  },
  header: {
    backgroundColor: '#ffffff',
    padding: 20,
    alignItems: 'center',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  rating: {
    fontSize: 18,
  },
  specialties: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    padding: 20,
    backgroundColor: '#ffffff',
    marginTop: 10,
  },
  tag: {
    backgroundColor: '#e0f2fe',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  tagText: {
    color: '#0369a1',
    fontSize: 14,
  },
  button: {
    backgroundColor: '#0ea5e9',
    margin: 20,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  section: {
    backgroundColor: '#ffffff',
    padding: 20,
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  bio: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
  detail: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 5,
  },
});

