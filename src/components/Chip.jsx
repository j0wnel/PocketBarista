/**
 * Chip Component
 * Horizontal scrollable filter chip for categories.
 */

import React from 'react';
import { Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '../config/colors';
import { Constants } from '../config/constants';

const Chip = ({ label, isSelected, onPress }) => {
  return (
    <TouchableOpacity
      style={[styles.chip, isSelected && styles.chipSelected]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: Constants.spacing.md,
    paddingVertical: Constants.spacing.sm,
    borderRadius: Constants.borderRadius.full,
    backgroundColor: Colors.gray[100],
    marginRight: Constants.spacing.sm,
    borderWidth: 1,
    borderColor: Colors.gray[200],
  },
  chipSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.text.secondary,
  },
  chipTextSelected: {
    color: Colors.white,
  },
});

export default Chip;
