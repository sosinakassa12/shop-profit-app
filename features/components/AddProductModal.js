import React, { useState } from 'react';
import { View, Text, TextInput, Button, Modal, StyleSheet, Alert, ScrollView } from 'react-native';
import { useDispatch } from 'react-redux';
import { addProduct } from '../products/productsSlice'; // Correct import path

const AddProductModal = ({ visible, onClose }) => {
  const dispatch = useDispatch();
  const [product, setProduct] = useState({
    name: '',
    description: '',
    cost: '',
    price: '',
    quantity: '',
    category: '',
  });

  // Validate inputs
// Validate inputs
const validateProduct = () => {
const { name, cost, price, quantity } = product;

if (!name || !price || !cost || !quantity) {
    Alert.alert('Error', 'Please fill in all required fields (name, cost, price, quantity).');
    return false;
}

const costNum = parseFloat(cost);
const priceNum = parseFloat(price);
const quantityNum = parseInt(quantity, 10);

if (isNaN(costNum) || isNaN(priceNum) || isNaN(quantityNum)) {
    Alert.alert('Error', 'Cost, price, and quantity must be numbers.');
    return false;
}

// New check: price cannot be lower than cost
if (priceNum < costNum) {
    Alert.alert('Error', 'Price cannot be lower than cost.');
    return false;
}

return true;
};


  const handleSave = () => {
    if (!validateProduct()) return;

    dispatch(addProduct({
      ...product,
      id: Date.now(), // unique id
      cost: parseFloat(product.cost),
      price: parseFloat(product.price),
      quantity: parseInt(product.quantity, 10),
    }));

    // Reset form and close modal
    setProduct({ name: '', description: '', cost: '', price: '', quantity: '', category: '' });
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide">
      <ScrollView contentContainerStyle={styles.modalContainer}>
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

        <Button title="Save Product" onPress={handleSave} />
        <Button title="Cancel" onPress={onClose} color="red" />
      </ScrollView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: { flexGrow: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 10, borderRadius: 6 },
});

export default AddProductModal;
