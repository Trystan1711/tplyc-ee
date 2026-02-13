import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Link } from 'expo-router';
import { getCountByType } from '@/utils/lyceeHelper';

export default function TypesLycees() {
  const [counts, setCounts] = useState<{ [key: string]: number }>({});

  useEffect(() => {
    const data = getCountByType();
    setCounts(data);
  }, []);

  const sortedTypes = Object.entries(counts)
    .sort(([, a], [, b]) => b - a);

  const totalLycees = Object.values(counts).reduce((a, b) => a + b, 0);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Link href="/" asChild>
          <TouchableOpacity>
            <Text style={styles.backButton}>← Retour</Text>
          </TouchableOpacity>
        </Link>
        <Text style={styles.title}>Nombre par Type de Lycée</Text>
        <Text style={styles.subtitle}>Total: {totalLycees} lycées</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.statsContainer}>
          {sortedTypes.map(([type, count]) => (
            <View key={type} style={styles.statCard}>
              <View style={styles.statLeft}>
                <Text style={styles.statType}>{type}</Text>
              </View>
              <View style={styles.statRight}>
                <View style={styles.countBadge}>
                  <Text style={styles.countText}>{count}</Text>
                </View>
                <Text style={styles.percentText}>
                  {((count / totalLycees) * 100).toFixed(1)}%
                </Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.chartContainer}>
          <Text style={styles.chartTitle}>Distribution visuelle</Text>
          {sortedTypes.map(([type, count]) => (
            <View key={`${type}-bar`} style={styles.barContainer}>
              <Text style={styles.barLabel}>{type}</Text>
              <View style={styles.barWrapper}>
                <View
                  style={[
                    styles.bar,
                    {
                      width: `${(count / Math.max(...Object.values(counts))) * 100}%`,
                    },
                  ]}
                />
              </View>
              <Text style={styles.barValue}>{count}</Text>
            </View>
          ))}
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
    backgroundColor: '#f59e0b',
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
  statsContainer: {
    marginBottom: 20,
  },
  statCard: {
    backgroundColor: 'white',
    padding: 15,
    marginVertical: 8,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: '#f59e0b',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statLeft: {
    flex: 1,
  },
  statType: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  statRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  countBadge: {
    backgroundColor: '#f59e0b',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginRight: 10,
  },
  countText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  percentText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  chartContainer: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  barContainer: {
    marginVertical: 10,
  },
  barLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  barWrapper: {
    backgroundColor: '#e5e7eb',
    height: 20,
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 3,
  },
  bar: {
    backgroundColor: '#f59e0b',
    height: '100%',
  },
  barValue: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
});
