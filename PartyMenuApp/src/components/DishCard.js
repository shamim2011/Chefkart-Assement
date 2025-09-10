import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

function DishCard({ dish, isSelected, toggleSelect, navigation }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: dish.image || 'https://via.placeholder.com/100' }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{dish.name}</Text>
        <Text style={styles.description}>{dish.description}</Text>
        <TouchableOpacity style={styles.button} onPress={() => toggleSelect(dish.id)}>
          <Text>{isSelected ? 'Remove' : 'Add'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Ingredient', { dish })}>
          <Text>Ingredients</Text>
        </TouchableOpacity>
      </View>
      {isSelected && <Text style={styles.added}>Added ✓</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', marginBottom: 15, padding: 10, borderWidth: 1, borderColor: '#ddd', borderRadius: 8 },
  image: { width: 100, height: 100, borderRadius: 8 },
  info: { flex: 1, marginLeft: 10 },
  name: { fontSize: 18, fontWeight: 'bold' },
  description: { fontSize: 14, color: 'gray' },
  button: { marginTop: 5, padding: 5, backgroundColor: '#eee', borderRadius: 4 },
  added: { position: 'absolute', top: 10, right: 10, color: 'green' },
});

export default DishCard;