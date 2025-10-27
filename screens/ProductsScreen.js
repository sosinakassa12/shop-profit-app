import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Image, ActivityIndicator, TouchableOpacity, TextInput } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts, sellProduct } from '../features/products/productsSlice';

export default function ProductsScreen({ navigation }) {  // <-- receive navigation
  const dispatch = useDispatch();
  const { productsArray, isLoading, errMess, salesArray } = useSelector(state => state.products);

  const [expandedProductId, setExpandedProductId] = useState(null);
  const [quantityInput, setQuantityInput] = useState('1');

  useEffect(() => {
    if (productsArray.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, productsArray.length]);

  const handleSell = (productId) => {
    const quantity = parseInt(quantityInput, 10);
    if (isNaN(quantity) || quantity <= 0) return;
    dispatch(sellProduct({ productId, quantity }));
    setQuantityInput('1');
  };

  const renderProduct = ({ item }) => {
    const totalSold = salesArray
      .filter(s => s.productId === item.id)
      .reduce((acc, s) => acc + s.quantity, 0);
    const leftover = item.quantity - totalSold;

    return (
      <View style={styles.productCard}>
        <Image source={{ uri: item.image }} style={styles.productImage} />
        <View style={styles.productInfo}>
          <Text style={styles.productName}>{item.name}</Text>
          <Text>{item.description}</Text>
          <Text>Price: ${item.price}</Text>
          <Text>Cost: ${item.cost}</Text>
          <Text>Total Quantity: {item.quantity}</Text>
          <Text>Sold: {totalSold}</Text>
          <Text>Leftover: {leftover}</Text>

          {expandedProductId === item.id && leftover > 0 && (
            <View style={styles.sellPanel}>
              <TextInput
                style={styles.input}
                value={quantityInput}
                keyboardType="numeric"
                onChangeText={setQuantityInput}
              />
              <TouchableOpacity
                style={styles.expandButton}
                onPress={() => handleSell(item.id)}
              >
                <Text style={styles.expandButtonText}>Sell</Text>
              </TouchableOpacity>
            </View>
          )}

          {leftover > 0 && (
            <TouchableOpacity
              onPress={() => setExpandedProductId(expandedProductId === item.id ? null : item.id)}
              style={styles.expandButton}
            >
              <Text style={styles.expandButtonText}>
                {expandedProductId === item.id ? 'Cancel Sell' : 'Sell Product'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  if (isLoading) return <Text style={styles.center}>Loading...</Text>;
  if (errMess) return <Text style={styles.center}>Error: {errMess}</Text>;

  return (
    <View style={{ flex: 1 }}>
      {/* Add Product Button */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('AddProduct')} // <-- navigate to AddProductScreen
      >
        <Text style={styles.addButtonText}>+ Add Product</Text>
      </TouchableOpacity>

      {/* Products List */}
      <FlatList
        data={productsArray}
        keyExtractor={item => item.id.toString()}
        renderItem={renderProduct}
        contentContainerStyle={{ padding: 10 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  productCard: { 
    backgroundColor: '#aac8f6ff', 
    padding: 12, 
    marginVertical: 6, 
    borderRadius: 12, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  productImage: { 
  width: 100, 
  height: 100, 
  borderRadius: 8,
  backgroundColor: '#d9d9d9', // light gray placeholder
  justifyContent: 'center',
  alignItems: 'center',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.3,
  shadowRadius: 4,
  elevation: 4,
},
  productInfo: { flex: 1, padding: 10 },
  productName: { fontWeight: 'bold', fontSize: 16 },
  sellPanel: { 
    marginTop: 10, 
    flexDirection: 'row', 
    alignItems: 'center',
    backgroundColor: '#82a7dfff',
    padding: 8,
    borderRadius: 10,
  },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 5, marginRight: 10, width: 60, borderRadius: 4 },
  expandButton: { marginTop: 10, backgroundColor: '#144fb6ff', padding: 8, borderRadius: 5, alignItems: 'center' },
  expandButtonText: { color: '#fff', fontWeight: 'bold' },
  addButton: { backgroundColor: '#144fb6ff', padding: 15, borderRadius: 12, alignItems: 'center', margin: 10 },
  addButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
