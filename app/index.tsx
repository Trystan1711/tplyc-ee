import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Link } from 'expo-router';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>LyceeApp</Text>
        <Text style={styles.subtitle}>Application de Gestion des Lycées</Text>
      </View>

      <View style={styles.menu}>
        <Link href="/lycees-creteil" asChild>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>
              📚 Liste des lycées de Créteil
            </Text>
          </TouchableOpacity>
        </Link>

        <Link href="/lycees-prives-paris" asChild>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>
              🏫 Lycées privés région parisienne
            </Text>
          </TouchableOpacity>
        </Link>

        <Link href="/types-lycees" asChild>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>
              📊 Nombre par type (LP, PR, LGT)
            </Text>
          </TouchableOpacity>
        </Link>

        <Link href="/mails-versailles" asChild>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>
              ✉️ Adresses mail - Académie Versailles
            </Text>
          </TouchableOpacity>
        </Link>

        <Link href="/academies-paris" asChild>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>
              🎓 Nombre lycées par académies (région parisienne)
            </Text>
          </TouchableOpacity>
        </Link>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Navigation via expo-router
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 20,
  },
  header: {
    backgroundColor: '#3b82f6',
    paddingVertical: 30,
    paddingHorizontal: 20,
    marginBottom: 20,
    borderRadius: 10,
    marginHorizontal: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  menu: {
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  button: {
    backgroundColor: 'white',
    paddingVertical: 16,
    paddingHorizontal: 15,
    marginVertical: 8,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#3b82f6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  footer: {
    paddingVertical: 20,
    paddingHorizontal: 10,
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  footerText: {
    textAlign: 'center',
    color: '#666',
    fontSize: 12,
  },
});
