import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const mockIngredients = [
  { id: 1, name: 'Paneer', quantity: '200g' },
  { id: 2, name: 'Onion', quantity: '2 medium' },
  { id: 3, name: 'Capsicum', quantity: '1 large' },
  { id: 4, name: 'Tomato', quantity: '3' },
  { id: 5, name: 'Spices', quantity: 'As per taste' },
  // Add more mock as needed
];

function IngredientScreen({ route }) {
  const { dish } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{dish.name}</Text>
      <Text style={styles.description}>{dish.description}</Text>
      <Text style={styles.sectionTitle}>Ingredients:</Text>
      <FlatList
        data={mockIngredients}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Text style={styles.ingredient}>{item.name}: {item.quantity}</Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  description: { fontSize: 16, marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  ingredient: { fontSize: 16, marginBottom: 5 },
});

export default IngredientScreen;