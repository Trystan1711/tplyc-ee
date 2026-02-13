import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';
import { Link } from 'expo-router';
import { getMailsVersailles } from '@/utils/lyceeHelper';
import type { Lycee } from '@/utils/lyceeHelper';

export default function MailsVersailles() {
  const [lycees, setLycees] = useState<Lycee[]>([]);

  useEffect(() => {
    const data = getMailsVersailles();
    setLycees(data);
  }, []);

  const handleEmailPress = (email: string | undefined) => {
    if (!email) return;
    Linking.openURL(`mailto:${email}`).catch(() => {
      Alert.alert('Erreur', 'Impossible d\'ouvrir le client email');
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Link href="/" asChild>
          <TouchableOpacity>
            <Text style={styles.backButton}>← Retour</Text>
          </TouchableOpacity>
        </Link>
        <Text style={styles.title}>Adresses Mail - Versailles</Text>
        <Text style={styles.subtitle}>Total: {lycees.length} lycées</Text>
      </View>

      <ScrollView style={styles.content}>
        {lycees.length > 0 ? (
          lycees.map((lycee, index) => (
            <View key={`${lycee.code_uai}-${index}`} style={styles.card}>
              <Text style={styles.cardTitle}>{lycee.nom_etablissement}</Text>
              <Text style={styles.cardDetail}>
                🏢 {lycee.patronyme}
              </Text>
              <Text style={styles.cardDetail}>
                📍 {lycee.adresse_postale}
              </Text>
              <TouchableOpacity
                onPress={() => handleEmailPress(lycee.mail)}
                style={styles.emailButton}
              >
                <Text style={styles.emailButtonText}>
                  ✉️ {lycee.mail}
                </Text>
              </TouchableOpacity>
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
    backgroundColor: '#8b5cf6',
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
    borderLeftColor: '#8b5cf6',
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
  emailButton: {
    marginTop: 10,
    paddingVertical: 8,
    paddingHorizontal: 10,
    backgroundColor: '#8b5cf6',
    borderRadius: 6,
  },
  emailButtonText: {
    color: 'white',
    fontSize: 13,
    fontWeight: '600',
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
