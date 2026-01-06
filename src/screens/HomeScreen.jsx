/**
 * HomeScreen
 * Main screen displaying the recipe feed with search and category filters.
 */

import React, { useState, useMemo, useContext } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  ScrollView,
  Text,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { RecipeCard, SearchBar, Chip } from '../components';
import { recipes } from '../data/recipes';
import { Colors } from '../config/colors';
import { Constants } from '../config/constants';
import { FavoritesContext } from '../context/FavoritesContext';

const categories = Constants.categories;

const HomeScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { favorites, toggleFavorite } = useContext(FavoritesContext);

  const filteredRecipes = useMemo(() => {
    let result = recipes;

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (recipe) =>
          recipe.title.toLowerCase().includes(query) ||
          recipe.shortDescription.toLowerCase().includes(query)
      );
    }

    // Filter by category
    if (selectedCategory !== 'All') {
      result = result.filter(
        (recipe) =>
          recipe.type === selectedCategory ||
          recipe.category === selectedCategory
      );
    }

    return result;
  }, [searchQuery, selectedCategory]);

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
      isFavorite={favorites.includes(item.id)}
    />
  );

  const renderEmptyList = () => (
    <View style={styles.emptyContainer}>
      <Icon name="coffee-off-outline" size={48} color={Colors.gray[400]} />
      <Text style={styles.emptyTitle}>No recipes found</Text>
      <Text style={styles.emptyText}>
        Try adjusting your search or filters
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Pocket Barista</Text>
        <Text style={styles.headerSubtitle}>Your perfect brew, every time</Text>
      </View>

      <SearchBar value={searchQuery} onChangeText={setSearchQuery} />

      <View style={styles.chipContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipScroll}
        >
          {categories.map((category) => (
            <Chip
              key={category}
              label={category}
              isSelected={selectedCategory === category}
              onPress={() => setSelectedCategory(category)}
            />
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filteredRecipes}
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
    paddingBottom: Constants.spacing.sm,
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
  chipContainer: {
    marginVertical: Constants.spacing.sm,
  },
  chipScroll: {
    paddingHorizontal: Constants.spacing.md,
  },
  listContent: {
    paddingBottom: Constants.spacing.xl,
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
  },
});

export default HomeScreen;
