/**
 * RecipeCard Component
 * Displays a recipe preview card with image, title, difficulty, and duration.
 */

import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Colors } from '../config/colors';
import { Constants } from '../config/constants';

const RecipeCard = ({ recipe, onPress, onFavoritePress, isFavorite }) => {
  const { title, shortDescription, difficulty, duration, image } = recipe;

  const getDifficultyColor = () => {
    switch (difficulty) {
      case 'Easy':
        return Colors.success;
      case 'Medium':
        return Colors.warning;
      case 'Hard':
        return Colors.error;
      default:
        return Colors.gray[500];
    }
  };

  const formatDuration = (minutes) => {
    if (minutes >= 60) {
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
    }
    return `${minutes} min`;
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Image source={image} style={styles.image} resizeMode="cover" />
      
      <TouchableOpacity
        style={styles.favoriteButton}
        onPress={onFavoritePress}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Icon 
          name={isFavorite ? 'heart' : 'heart-outline'} 
          size={20} 
          color={Colors.accent} 
        />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <Text style={styles.description} numberOfLines={2}>
          {shortDescription}
        </Text>

        <View style={styles.metaContainer}>
          <View style={[styles.badge, { backgroundColor: getDifficultyColor() }]}>
            <Text style={styles.badgeText}>{difficulty}</Text>
          </View>
          <View style={styles.durationContainer}>
            <Icon name="clock-outline" size={16} color={Colors.text.tertiary} />
            <Text style={styles.durationText}>{formatDuration(duration)}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    borderRadius: Constants.borderRadius.lg,
    marginHorizontal: Constants.spacing.md,
    marginVertical: Constants.spacing.sm,
    ...Constants.shadow.md,
  },
  image: {
    width: '100%',
    height: 160,
    borderTopLeftRadius: Constants.borderRadius.lg,
    borderTopRightRadius: Constants.borderRadius.lg,
  },
  favoriteButton: {
    position: 'absolute',
    top: Constants.spacing.sm,
    right: Constants.spacing.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: Constants.borderRadius.full,
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: Constants.spacing.md,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: Constants.spacing.xs,
  },
  description: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginBottom: Constants.spacing.sm,
    lineHeight: 20,
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  badge: {
    paddingHorizontal: Constants.spacing.sm,
    paddingVertical: Constants.spacing.xs,
    borderRadius: Constants.borderRadius.sm,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.white,
  },
  durationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  durationText: {
    fontSize: 14,
    color: Colors.text.tertiary,
  },
});

export default RecipeCard;
