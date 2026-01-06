/**
 * RecipeDetailScreen
 * Displays full recipe details with ingredients, steps, and brew timer.
 */

import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { BrewTimer } from '../components';
import { Colors } from '../config/colors';
import { Constants } from '../config/constants';
import { FavoritesContext } from '../context/FavoritesContext';

const RecipeDetailScreen = ({ route, navigation }) => {
  const { recipe } = route.params;
  const { favorites, toggleFavorite } = useContext(FavoritesContext);
  const [activeTimerStep, setActiveTimerStep] = useState(null);

  const isFavorite = favorites.includes(recipe.id);

  const formatDuration = (minutes) => {
    if (minutes >= 60) {
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
    }
    return `${minutes} min`;
  };

  const getDifficultyColor = () => {
    switch (recipe.difficulty) {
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

  const handleStartTimer = (stepIndex, timerSeconds) => {
    setActiveTimerStep(activeTimerStep === stepIndex ? null : stepIndex);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Image */}
        <View style={styles.heroContainer}>
          <Image source={recipe.image} style={styles.heroImage} resizeMode="cover" />
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Icon name="arrow-left" size={24} color={Colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={() => toggleFavorite(recipe.id)}
          >
            <Icon 
              name={isFavorite ? 'heart' : 'heart-outline'} 
              size={22} 
              color={Colors.accent} 
            />
          </TouchableOpacity>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Title & Meta */}
          <Text style={styles.title}>{recipe.title}</Text>
          <Text style={styles.description}>{recipe.shortDescription}</Text>

          <View style={styles.metaContainer}>
            <View style={[styles.badge, { backgroundColor: getDifficultyColor() }]}>
              <Text style={styles.badgeText}>{recipe.difficulty}</Text>
            </View>
            <View style={styles.metaItem}>
              <Icon name="clock-outline" size={16} color={Colors.text.tertiary} />
              <Text style={styles.metaText}>{formatDuration(recipe.duration)}</Text>
            </View>
            <View style={styles.metaItem}>
              <Icon name="coffee" size={16} color={Colors.text.tertiary} />
              <Text style={styles.metaText}>{recipe.category}</Text>
            </View>
          </View>

          {/* Ingredients */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Ingredients</Text>
            {recipe.ingredients.map((ingredient, index) => (
              <View key={index} style={styles.ingredientRow}>
                <Icon name="circle-small" size={24} color={Colors.accent} />
                <Text style={styles.ingredientName}>{ingredient.name}</Text>
                <Text style={styles.ingredientQuantity}>{ingredient.quantity}</Text>
              </View>
            ))}
          </View>

          {/* Steps */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Instructions</Text>
            {recipe.steps.map((step, index) => (
              <View key={index} style={styles.stepContainer}>
                <View style={styles.stepHeader}>
                  <View style={styles.stepNumber}>
                    <Text style={styles.stepNumberText}>{step.step}</Text>
                  </View>
                  <Text style={styles.stepInstruction}>{step.instruction}</Text>
                </View>

                {step.timerSeconds && (
                  <View style={styles.timerContainer}>
                    {activeTimerStep === index ? (
                      <BrewTimer
                        initialSeconds={step.timerSeconds}
                        onComplete={() => setActiveTimerStep(null)}
                      />
                    ) : (
                      <TouchableOpacity
                        style={styles.startTimerButton}
                        onPress={() => handleStartTimer(index, step.timerSeconds)}
                      >
                        <Icon name="timer-outline" size={18} color={Colors.white} />
                        <Text style={styles.startTimerText}>
                          Start Timer ({step.timerSeconds}s)
                        </Text>
                      </TouchableOpacity>
                    )}
                  </View>
                )}
              </View>
            ))}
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
  heroContainer: {
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: 280,
  },
  backButton: {
    position: 'absolute',
    top: Constants.spacing.md,
    left: Constants.spacing.md,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: Constants.borderRadius.full,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoriteButton: {
    position: 'absolute',
    top: Constants.spacing.md,
    right: Constants.spacing.md,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: Constants.borderRadius.full,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: Constants.spacing.md,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: Constants.spacing.xs,
  },
  description: {
    fontSize: 16,
    color: Colors.text.secondary,
    lineHeight: 24,
    marginBottom: Constants.spacing.md,
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Constants.spacing.lg,
    gap: Constants.spacing.md,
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
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 14,
    color: Colors.text.tertiary,
  },
  section: {
    marginBottom: Constants.spacing.lg,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: Constants.spacing.md,
  },
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Constants.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[100],
  },
  ingredientName: {
    flex: 1,
    fontSize: 16,
    color: Colors.text.primary,
  },
  ingredientQuantity: {
    fontSize: 14,
    color: Colors.text.tertiary,
    fontWeight: '500',
  },
  stepContainer: {
    marginBottom: Constants.spacing.md,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Constants.spacing.sm,
  },
  stepNumberText: {
    color: Colors.white,
    fontWeight: '600',
    fontSize: 14,
  },
  stepInstruction: {
    flex: 1,
    fontSize: 16,
    color: Colors.text.primary,
    lineHeight: 24,
  },
  timerContainer: {
    marginTop: Constants.spacing.sm,
    marginLeft: 36,
  },
  startTimerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.accent,
    paddingHorizontal: Constants.spacing.md,
    paddingVertical: Constants.spacing.sm,
    borderRadius: Constants.borderRadius.md,
    alignSelf: 'flex-start',
    gap: 6,
  },
  startTimerText: {
    color: Colors.white,
    fontWeight: '600',
  },
});

export default RecipeDetailScreen;
