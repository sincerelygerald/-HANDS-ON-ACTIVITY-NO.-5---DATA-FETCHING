import { DataContext, DataProvider } from "@/context/DataContext";
import { User } from "@/types/types";
import React, { useContext, useEffect, useState } from "react";
import { ActivityIndicator, Image, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, useColorScheme, useWindowDimensions, View } from "react-native";

const AppContent: React.FC = () => {
  const { setUsers } = useContext(DataContext);
  const [products, setProducts] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<User[]>([]);
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const { width: screenWidth } = useWindowDimensions();
  const cardWidth = screenWidth > 600 ? screenWidth / 3 - 24 : screenWidth / 2 - 20;

  // Fetch all products, no limit or skip
  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`https://dummyjson.com/products`);
      const result = await response.json();
      setProducts(result.products);
      setUsers(result.products);
    } catch (err) {
      setError("Failed to fetch products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts = products.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleReload = () => {
    fetchProducts();
  };

  const addToCart = (product: User) => {
    setCart(prev => [...prev, product]);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDark ? "#222" : "#fafafa" }]}>
      <Text style={styles.header}>MY PRODUCTS</Text>
      <TextInput
        style={styles.searchBar}
        placeholder="Search products..."
        value={search}
        onChangeText={setSearch}
      />
      {loading && <ActivityIndicator size="large" color="#4CAF50" />}
      {error && <Text style={styles.error}>{error}</Text>}
      <ScrollView>
        <View style={styles.cardContainer}>
          {filteredProducts.map(product => (
            <View key={product.id} style={[styles.card, { width: cardWidth }]}>
              <Image source={{ uri: product.thumbnail }} style={styles.image} />
              <Text style={styles.name}>{product.title}</Text>
              <Text style={styles.price}>${product.price}</Text>
              <Text style={styles.description}>{product.description}</Text>
              <TouchableOpacity style={styles.cartButton} onPress={() => addToCart(product)}>
                <Text style={{ color: "#fff" }}>Add to Cart</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
      <View style={styles.buttonWrapper}>
        <TouchableOpacity style={styles.customButton} onPress={handleReload}>
          <Text style={styles.buttonText}>Reload Data</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default function Index() {
  return (
    <DataProvider>
      <AppContent />
    </DataProvider>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    marginTop: 40, 
    paddingHorizontal: 10, 
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 16,
    color: "#2196F3",
    letterSpacing: 2,
  },
  searchBar: {
    margin: 10,
    padding: 8,
    borderRadius: 8,
    backgroundColor: "#f0f0f0",
    fontSize: 16,
  },
  error: {
    color: "red",
    textAlign: "center",
    marginVertical: 10,
  },
  cardContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    margin: 8,
    elevation: 2,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  image: {
    width: "100%",
    height: 120,
    borderRadius: 8,
    marginBottom: 8,
    resizeMode: "cover",
  },
  name: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 4,
    textAlign: "center",
  },
  price: {
    color: "#4CAF50",
    fontSize: 15,
    marginBottom: 4,
    textAlign: "center",
  },
  description: {
    fontSize: 13,
    color: "#555",
    textAlign: "center",
  },
  buttonWrapper: {
    alignItems: "center",
    marginVertical: 20,
  },
  customButton: {
    backgroundColor: "#4CAF50",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    elevation: 3,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  cartButton: {
    marginTop: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: "#2196F3",
    alignItems: "center",
  },
});
