/**
 * SearchBar Component
 * Search input for filtering recipes.
 */

import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Colors } from '../config/colors';
import { Constants } from '../config/constants';

const SearchBar = ({ value, onChangeText, placeholder = 'Search recipes...' }) => {
  const handleClear = () => {
    onChangeText('');
  };

  return (
    <View style={styles.container}>
      <Icon name="magnify" size={20} color={Colors.gray[500]} style={styles.searchIcon} />
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Colors.gray[400]}
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
      />
      {value.length > 0 && (
        <TouchableOpacity onPress={handleClear} style={styles.clearButton}>
          <Icon name="close-circle" size={18} color={Colors.gray[500]} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.gray[100],
    borderRadius: Constants.borderRadius.lg,
    paddingHorizontal: Constants.spacing.md,
    marginHorizontal: Constants.spacing.md,
    marginVertical: Constants.spacing.sm,
    height: 48,
  },
  searchIcon: {
    marginRight: Constants.spacing.sm,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: Colors.text.primary,
  },
  clearButton: {
    padding: Constants.spacing.xs,
  },
});

export default SearchBar;
