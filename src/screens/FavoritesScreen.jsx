/**
 * FavoritesScreen
 * Displays user's saved favorite recipes.
 */

import React, { useContext } from 'react';
import {
  View,
  FlatList,
  Text,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { RecipeCard } from '../components';
import { recipes } from '../data/recipes';
import { Colors } from '../config/colors';
import { Constants } from '../config/constants';
import { FavoritesContext } from '../context/FavoritesContext';

const FavoritesScreen = ({ navigation }) => {
  const { favorites, toggleFavorite } = useContext(FavoritesContext);

  const favoriteRecipes = recipes.filter((recipe) =>
    favorites.includes(recipe.id)
  );

  const handleRecipePress = (recipe) => {
    navigation.navigate('RecipeDetail', { recipe });
  };

  const handleFavoritePress = (recipeId) => {
    toggleFavorite(recipeId);
  };

  const renderRecipeCard = ({ item }) => (
    <RecipeCard
      recipe={item}
      onPress={() => handleRecipePress(item)}
      onFavoritePress={() => handleFavoritePress(item.id)}
      isFavorite={true}
    />
  );

  const renderEmptyList = () => (
    <View style={styles.emptyContainer}>
      <Icon name="heart-outline" size={64} color={Colors.gray[300]} />
      <Text style={styles.emptyTitle}>No favorites yet</Text>
      <Text style={styles.emptyText}>
        Tap the heart icon on a recipe to save it here
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Favorites</Text>
        <Text style={styles.headerSubtitle}>
          {favoriteRecipes.length} saved recipe{favoriteRecipes.length !== 1 ? 's' : ''}
        </Text>
      </View>

      <FlatList
        data={favoriteRecipes}
        renderItem={renderRecipeCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={renderEmptyList}
      />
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
  listContent: {
    paddingBottom: Constants.spacing.xl,
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: Constants.spacing['2xl'],
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text.primary,
    marginTop: Constants.spacing.md,
    marginBottom: Constants.spacing.xs,
  },
  emptyText: {
    fontSize: 14,
    color: Colors.text.tertiary,
    textAlign: 'center',
    paddingHorizontal: Constants.spacing.xl,
  },
});

export default FavoritesScreen;
