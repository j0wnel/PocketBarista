import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView, SafeAreaView } from 'react-native';
import { FavoritesContext } from '../context/FavoritesContext';
import { Colors } from '../config/colors';
import { Constants } from '../config/constants';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const SettingsScreen = () => {
  const { clearFavorites, favorites } = useContext(FavoritesContext);

  const handleClearFavorites = () => {
    Alert.alert(
      'Clear Favorites',
      'Are you sure you want to remove all your favorite recipes? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => {
            clearFavorites();
            Alert.alert('Success', 'All favorites have been cleared.');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
        <Text style={styles.headerSubtitle}>App preferences and info</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* App Info Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <View style={styles.card}>
            <View style={styles.row}>
              <Icon name="information-outline" size={24} color={Colors.primary} />
              <View style={styles.textContainer}>
                <Text style={styles.label}>Version</Text>
                <Text style={styles.value}>1.0.0 (MVP)</Text>
              </View>
            </View>
            <View style={[styles.row, styles.borderTop]}>
              <Icon name="coffee-outline" size={24} color={Colors.primary} />
              <View style={styles.textContainer}>
                <Text style={styles.label}>Pocket Barista</Text>
                <Text style={styles.value}>Your offline coffee companion</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Data Management Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data</Text>
          <View style={styles.card}>
            <TouchableOpacity 
              style={styles.row} 
              onPress={handleClearFavorites}
              disabled={favorites.length === 0}
            >
              <Icon 
                name="delete-outline" 
                size={24} 
                color={favorites.length === 0 ? Colors.gray[400] : Colors.error} 
              />
              <View style={styles.textContainer}>
                <Text style={[
                  styles.label, 
                  favorites.length === 0 && { color: Colors.gray[400] }
                ]}>
                  Clear Favorites
                </Text>
                <Text style={styles.value}>
                  {favorites.length} saved recipes
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  header: {
    paddingHorizontal: Constants.spacing.md,
    paddingTop: Constants.spacing.md,
    paddingBottom: Constants.spacing.md,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  headerSubtitle: {
    fontSize: 14,
    color: Colors.text.tertiary,
    marginTop: Constants.spacing.xs,
  },
  content: {
    padding: Constants.spacing.md,
  },
  section: {
    marginBottom: Constants.spacing.xl,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.gray[600],
    marginBottom: Constants.spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.gray[200],
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Constants.spacing.md,
  },
  borderTop: {
    borderTopWidth: 1,
    borderTopColor: Colors.gray[100],
  },
  textContainer: {
    marginLeft: Constants.spacing.md,
    flex: 1,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.text.primary,
    marginBottom: 4,
  },
  value: {
    fontSize: 14,
    color: Colors.gray[500],
  },
});

export default SettingsScreen;
