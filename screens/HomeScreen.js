import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { sellProduct } from '../features/products/productsSlice'; 
import AddProductModal from '../features/components/AddProductModal';

const HomeScreen = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.productsArray);
  const sales = useSelector((state) => state.products.salesArray || []);
  const isLoading = useSelector((state) => state.products.isLoading);
  const errMess = useSelector((state) => state.products.errMess);

  const [modalVisible, setModalVisible] = useState(false);
  const [expandedProduct, setExpandedProduct] = useState(null); 
  const [sellQuantity, setSellQuantity] = useState('1');

  // Revenue & profit based on sales
  const totalRevenue = sales.reduce((acc, s) => acc + s.salePrice * s.quantity, 0);
  const totalProfit = sales.reduce((acc, s) => {
    const product = products.find(p => p.id === s.productId);
    return product ? acc + (product.price - product.cost) * s.quantity : acc;
  }, 0);

 const handleSell = (product) => {
  const quantity = parseInt(sellQuantity, 10);
  if (quantity <= 0 || quantity > product.quantity) return;
   const totalSold = sales
    .filter(s => s.productId === product.id)
    .reduce((acc, s) => acc + s.quantity, 0);
  const leftover = product.quantity - totalSold;

  if (quantity > leftover) {
    Alert.alert('Error', `Cannot sell more than leftover quantity (${leftover})`);
    return;
  }
  dispatch(
    sellProduct({ 
      productId: product.id, 
      quantity, 
      price: parseFloat(product.price) 
    })
  );
  setExpandedProduct(null);
  setSellQuantity('1');
};


  if (isLoading) return <Text>Loading...</Text>;
  if (errMess) return <Text>Error: {errMess}</Text>;

  return (
    <View style={styles.container}>
      <View style={styles.cardsContainer}>
        <View style={styles.cardRevenue}>
          <Text style={styles.cardTitle}>Revenue</Text>
          <Text>${totalRevenue.toFixed(2)}</Text>
        </View>
        <View style={styles.cardProfit}>
          <Text style={styles.cardTitle}>Profit</Text>
          <Text>${totalProfit.toFixed(2)}</Text>
        </View>
      </View>

      <FlatList
        data={products}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => {
          const totalSold = sales
            .filter(s => s.productId === item.id)
            .reduce((acc, s) => acc + s.quantity, 0);
          const leftover = item.quantity - totalSold;

          return (
            <View style={styles.productCard}>
              <TouchableOpacity onPress={() => setExpandedProduct(item.id === expandedProduct ? null : item.id)}>
                <Text style={styles.productName}>{item.name}</Text>
                <Text>Price: ${item.price}</Text>
                <Text>Quantity: {item.quantity}</Text>
                <Text>Sold: {totalSold}</Text>
                <Text>Leftover: {leftover}</Text>
              </TouchableOpacity>

              {expandedProduct === item.id && (
                <View style={styles.sellPanel}>
                  <TextInput
                    style={styles.input}
                    value={sellQuantity}
                    keyboardType="numeric"
                    onChangeText={setSellQuantity}
                  />
                  <TouchableOpacity
                    style={styles.addButton}
                    onPress={() => handleSell(item)}
                  >
                   <Text style={styles.addButtonText}>    Sell    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          );
        }}
      />

      <TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}>
        <Text style={styles.addButtonText}>+ Add Product</Text>
      </TouchableOpacity>

      <AddProductModal visible={modalVisible} onClose={() => setModalVisible(false)} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
cardsContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
cardRevenue: {
  flex: 1,
  backgroundColor: '#4CAF50', 
  borderRadius: 12,
  padding: 20,
  marginHorizontal: 5,
  alignItems: 'center',
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.3,
  shadowRadius: 8,
  elevation: 10,
},
cardProfit: {
  flex: 1,
  backgroundColor: '#e3b52bff', 
  borderRadius: 12,
  padding: 20,
  marginHorizontal: 5,
  alignItems: 'center',
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.3,
  shadowRadius: 8,
  elevation: 10,
},
cardTitle: {
  fontWeight: 'bold',
  fontSize: 18,
  color: '000', // soft gold/champagne
  marginBottom: 8,
},
cardValue: {
  fontSize: 22,
  fontWeight: 'bold',
  color: '#F0F0F0', // off-white for readability
},

 productCard: { 
  backgroundColor: '#aac8f6ff', // light modern gray-blue
  padding: 12, 
  marginVertical: 6, 
  borderRadius: 12, 
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 4,
  elevation: 3,
},
productName: { 
  fontWeight: '700', 
  fontSize: 16, 
  color: '#000000ff', // modern dark text
},
addButton: { 
  backgroundColor: '#144fb6ff', // vibrant coral
  paddingVertical: 14, 
  borderRadius: 16, 
  alignItems: 'center', 
  marginTop: 12,
  shadowColor: '#000000ff',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.3,
  shadowRadius: 6,
  elevation: 5,
},
addButtonText: { 
  color: '#fff', 
  fontWeight: '700', 
  fontSize: 16,
},
sellPanel: { 
  marginTop: 10, 
  flexDirection: 'row', 
  alignItems: 'center',
  backgroundColor: '#82a7dfff', // soft, modern accent
  padding: 8,
  borderRadius: 10,
},

  input: { borderWidth: 1, borderColor: '#ccc', padding: 5, width: 60, marginRight: 10, borderRadius: 4 },
});

export default HomeScreen;
