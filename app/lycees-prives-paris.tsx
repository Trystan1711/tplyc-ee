import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Link } from 'expo-router';
import { getLyceesPrivesParisienne } from '@/utils/lyceeHelper';
import type { Lycee } from '@/utils/lyceeHelper';

export default function LyceesPrivesParis() {
  const [lycees, setLycees] = useState<Lycee[]>([]);

  useEffect(() => {
    const data = getLyceesPrivesParisienne();
    setLycees(data);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Link href="/" asChild>
          <TouchableOpacity>
            <Text style={styles.backButton}>← Retour</Text>
          </TouchableOpacity>
        </Link>
        <Text style={styles.title}>Lycées Privés Région Parisienne</Text>
        <Text style={styles.subtitle}>Total: {lycees.length} lycées</Text>
      </View>

      <ScrollView style={styles.content}>
        {lycees.length > 0 ? (
          lycees.map((lycee, index) => (
            <View key={`${lycee.code_uai}-${index}`} style={styles.card}>
              <Text style={styles.cardTitle}>{lycee.nom_etablissement}</Text>
              <Text style={styles.cardDetail}>
                📍 {lycee.adresse_postale}
              </Text>
              <Text style={styles.cardDetail}>
                Académie: {lycee.academie}
              </Text>
              <Text style={styles.cardDetail}>
                Type: {lycee.sigle_uai}
              </Text>
              {lycee.mail && (
                <Text style={styles.cardDetail}>
                  ✉️ {lycee.mail}
                </Text>
              )}
            </View>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>Aucun lycée trouvé</Text>
          </View>
        )}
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
    backgroundColor: '#10b981',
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
  card: {
    backgroundColor: 'white',
    padding: 15,
    marginVertical: 8,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#10b981',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  cardDetail: {
    fontSize: 13,
    color: '#666',
    marginVertical: 3,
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
