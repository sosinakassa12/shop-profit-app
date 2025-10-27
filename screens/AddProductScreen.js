import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { useDispatch } from 'react-redux';
import { addProduct } from '../features/products/productsSlice';

export default function AddProductScreen({ navigation }) {
  const dispatch = useDispatch();
  const [product, setProduct] = useState({
    name: '',
    description: '',
    cost: '',
    price: '',
    quantity: '',
    category: '',
  });

  const validateProduct = () => {
    if (!product.name || !product.price || !product.cost || !product.quantity) {
      Alert.alert('Error', 'Please fill in all required fields (name, cost, price, quantity).');
      return false;
    }
    if (isNaN(product.cost) || isNaN(product.price) || isNaN(product.quantity)) {
      Alert.alert('Error', 'Cost, price, and quantity must be numbers.');
      return false;
    }
    if (parseFloat(product.price) < parseFloat(product.cost)) {
      Alert.alert('Warning', 'Price is lower than cost!');
    }
    return true;
  };

  const handleSave = () => {
    if (!validateProduct()) return;

    dispatch(addProduct({
      ...product,
      id: Date.now(),
      cost: parseFloat(product.cost),
      price: parseFloat(product.price),
      quantity: parseInt(product.quantity, 10),
    }));

    setProduct({ name: '', description: '', cost: '', price: '', quantity: '', category: '' });
    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Add New Product</Text>

      {['name', 'description', 'cost', 'price', 'quantity', 'category'].map((field) => (
        <TextInput
          key={field}
          style={styles.input}
          placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
          value={product[field]}
          keyboardType={['cost', 'price', 'quantity'].includes(field) ? 'numeric' : 'default'}
          onChangeText={(text) => setProduct({ ...product, [field]: text })}
        />
      ))}

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Save Product</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.cancelButton} onPress={() => navigation.goBack()}>
        <Text style={styles.cancelButtonText}>Cancel</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f6f8fa', 
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#000000ff', 
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    marginBottom: 12,
    borderRadius: 10,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  saveButton: {
    backgroundColor: '#144fb6ff', // modern blue
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },
  saveButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  cancelButton: {
    backgroundColor: '#d24646ff', // red cancel button
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },
  cancelButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
