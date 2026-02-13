import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Link } from 'expo-router';
import { getCountByAcademy } from '@/utils/lyceeHelper';

export default function AcademiesParis() {
  const [counts, setCounts] = useState<{ [key: string]: number }>({});

  useEffect(() => {
    const data = getCountByAcademy();
    setCounts(data);
  }, []);

  const sortedAcademies = Object.entries(counts)
    .sort(([, a], [, b]) => b - a);

  const totalLycees = Object.values(counts).reduce((a, b) => a + b, 0);
  const maxCount = Math.max(...Object.values(counts));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Link href="/" asChild>
          <TouchableOpacity>
            <Text style={styles.backButton}>← Retour</Text>
          </TouchableOpacity>
        </Link>
        <Text style={styles.title}>Académies Région Parisienne</Text>
        <Text style={styles.subtitle}>Total: {totalLycees} lycées</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.cardsContainer}>
          {sortedAcademies.length > 0 ? (
            sortedAcademies.map(([academy, count]) => (
              <View key={academy} style={styles.card}>
                <View style={styles.cardHeader}>
                  <Text style={styles.academyName}>🎓 {academy}</Text>
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{count}</Text>
                  </View>
                </View>
                <Text style={styles.percentText}>
                  {((count / totalLycees) * 100).toFixed(1)}% des lycées
                </Text>
                <View style={styles.barWrapper}>
                  <View
                    style={[
                      styles.bar,
                      { width: `${(count / maxCount) * 100}%` },
                    ]}
                  />
                </View>
              </View>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>Aucune académie trouvée</Text>
            </View>
          )}
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Résumé Statistique</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Nombre total d'académies :</Text>
            <Text style={styles.summaryValue}>{sortedAcademies.length}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Nombre total de lycées :</Text>
            <Text style={styles.summaryValue}>{totalLycees}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Moyenne par académie :</Text>
            <Text style={styles.summaryValue}>
              {(totalLycees / sortedAcademies.length).toFixed(0)}
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#06b6d4',
    paddingVertical: 20,
    paddingHorizontal: 15,
    paddingTop: 30,
  },
  backButton: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  content: {
    padding: 10,
  },
  cardsContainer: {
    marginBottom: 20,
  },
  card: {
    backgroundColor: 'white',
    padding: 15,
    marginVertical: 8,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#06b6d4',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  academyName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  badge: {
    backgroundColor: '#06b6d4',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
  percentText: {
    fontSize: 13,
    color: '#666',
    marginBottom: 8,
  },
  barWrapper: {
    backgroundColor: '#e0f2fe',
    height: 24,
    borderRadius: 12,
    overflow: 'hidden',
  },
  bar: {
    backgroundColor: '#06b6d4',
    height: '100%',
    borderRadius: 12,
  },
  summaryCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    borderTopWidth: 3,
    borderTopColor: '#06b6d4',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  summaryLabel: {
    fontSize: 14,
    color: '#666',
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#06b6d4',
  },
  emptyState: {
    padding: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
});
