import React, { useState } from 'react';
import { View, Text, TextInput, Switch, StyleSheet, Button } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

import DishCard from '../components/DishCard';
import dishes from '../data/dishes.json';

const Tab = createMaterialTopTabNavigator();

const categories = ['Starter', 'Main Course', 'Dessert', 'Sides'];

function CategoryScreen({ category, search, isVeg, isNonVeg, selectedDishes, toggleSelect, navigation }) {
  const categoryDishes = dishes.filter((d) => d.mealType === category.toUpperCase());
  const filteredDishes = categoryDishes.filter((dish) => {
    const matchesSearch = dish.name.toLowerCase().includes(search.toLowerCase());
    const matchesType = (isVeg && dish.type === 'VEG') || (isNonVeg && dish.type === 'NON-VEG');
    return matchesSearch && matchesType;
  });

  return (
    <View style={styles.categoryContainer}>
      {filteredDishes.length === 0 ? (
        <Text style={styles.noDishes}>No dishes found</Text>
      ) : (
        filteredDishes.map((dish) => (
          <DishCard
            key={dish.id}
            dish={dish}
            isSelected={selectedDishes.includes(dish.id)}
            toggleSelect={toggleSelect}
            navigation={navigation}
          />
        ))
      )}
    </View>
  );
}

function MenuScreen({ navigation }) {
  const [search, setSearch] = useState('');
  const [isVeg, setIsVeg] = useState(true);
  const [isNonVeg, setIsNonVeg] = useState(true);
  const [selectedDishes, setSelectedDishes] = useState([]);

  const toggleSelect = (id) => {
    setSelectedDishes((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const getCategoryCount = (category) =>
    dishes.filter((d) => d.mealType === category.toUpperCase() && selectedDishes.includes(d.id)).length;

  const totalSelected = selectedDishes.length;

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchBar}
        placeholder="Search dishes..."
        value={search}
        onChangeText={setSearch}
      />
      <View style={styles.filters}>
        <Text>Veg</Text>
        <Switch value={isVeg} onValueChange={setIsVeg} />
        <Text>Non-Veg</Text>
        <Switch value={isNonVeg} onValueChange={setIsNonVeg} />
      </View>
      <Tab.Navigator>
        {categories.map((cat) => (
          <Tab.Screen
            key={cat}
            name={cat}
            options={{ tabBarLabel: `${cat} (${getCategoryCount(cat)})` }}
          >
            {(props) => (
              <CategoryScreen
                {...props}
                category={cat}
                search={search}
                isVeg={isVeg}
                isNonVeg={isNonVeg}
                selectedDishes={selectedDishes}
                toggleSelect={toggleSelect}
                navigation={navigation}
              />
            )}
          </Tab.Screen>
        ))}
      </Tab.Navigator>
      <View style={styles.summary}>
        <Text>Total selected dishes: {totalSelected}</Text>
        <Button title="Continue" onPress={() => console.log('Continue pressed')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  searchBar: { height: 40, borderColor: 'gray', borderWidth: 1, margin: 10, padding: 10 },
  filters: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', margin: 10 },
  categoryContainer: { flex: 1, padding: 10 },
  noDishes: { textAlign: 'center', marginTop: 20 },
  summary: { padding: 10, alignItems: 'center', borderTopWidth: 1, borderColor: 'gray' },
});

export default MenuScreen;