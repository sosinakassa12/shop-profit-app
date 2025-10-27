import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';

export default function SalesHistoryScreen() {
  const sales = useSelector(state => state.products.salesArray);
  const products = useSelector(state => state.products.productsArray);

  // Sort sales newest first
  const sortedSales = [...sales].sort((a, b) => new Date(b.date) - new Date(a.date));

  const renderItem = ({ item }) => {
    const product = products.find(p => p.id === item.productId);
    return (
      <View style={styles.saleCard}>
        <Text style={styles.productName}>{product?.name || 'Unknown Product'}</Text>
        <View style={styles.saleInfo}>
          <Text style={styles.label}>Qty:</Text>
          <Text style={styles.value}>{item.quantity}</Text>
        </View>
        <View style={styles.saleInfo}>
          <Text style={styles.label}>Price:</Text>
          <Text style={styles.value}>${item.salePrice}</Text>
        </View>
        <View style={styles.saleInfo}>
          <Text style={styles.label}>Total:</Text>
          <Text style={styles.value}>${(item.quantity * item.salePrice).toFixed(2)}</Text>
        </View>
        <Text style={styles.timestamp}>{new Date(item.date).toLocaleString()}</Text>
      </View>
    );
  };

  return (
    <FlatList
      data={sortedSales}
      keyExtractor={(item, index) => index.toString()}
      renderItem={renderItem}
      contentContainerStyle={styles.container}
      ListEmptyComponent={<Text style={styles.empty}>No sales yet.</Text>}
    />
  );
}

const styles = StyleSheet.create({
  container: { padding: 15 },
  saleCard: {
    backgroundColor: '#aac8f6ff', // light modern blue
    padding: 15,
    marginVertical: 6,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  productName: { fontWeight: 'bold', fontSize: 18, marginBottom: 6, color: '#000000ff' },
  saleInfo: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  label: { fontWeight: '600', color: '#333' },
  value: { fontWeight: 'bold', color: '#000' },
  timestamp: { marginTop: 8, fontSize: 12, color: '#555', fontStyle: 'italic' },
  empty: { textAlign: 'center', marginTop: 50, fontSize: 16, color: '#888' },
});
