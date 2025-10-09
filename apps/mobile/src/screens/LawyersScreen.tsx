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
import { api } from '../lib/api';

export default function LawyersScreen() {
  const navigation = useNavigation();

  const { data, isLoading } = useQuery({
    queryKey: ['lawyers'],
    queryFn: async () => {
      const response = await api.get('/lawyers');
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
        data={data?.data || []}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate('LawyerProfile' as never, { id: item._id } as never)
            }
          >
            <Text style={styles.name}>{item.userId?.name}</Text>
            <Text style={styles.bio} numberOfLines={2}>
              {item.bio}
            </Text>
            <View style={styles.specialties}>
              {item.specialties?.slice(0, 3).map((spec: string) => (
                <View key={spec} style={styles.tag}>
                  <Text style={styles.tagText}>{spec}</Text>
                </View>
              ))}
            </View>
            <Text style={styles.rate}>₪{item.rates?.hourly || 'N/A'}/שעה</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={styles.centerContainer}>
            <Text style={styles.emptyText}>לא נמצאו עורכי דין</Text>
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
  },
  list: {
    padding: 15,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  bio: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 10,
  },
  specialties: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
    marginBottom: 10,
  },
  tag: {
    backgroundColor: '#e0f2fe',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  tagText: {
    color: '#0369a1',
    fontSize: 12,
  },
  rate: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0ea5e9',
  },
  emptyText: {
    fontSize: 16,
    color: '#6b7280',
  },
});

