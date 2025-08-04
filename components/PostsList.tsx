import { useContext } from "react";
import { StyleSheet, Text, View } from "react-native";
import { DataContext } from "../context/DataContext";
import { Post, User } from "../types/types";

export default function PostsList() {
  const { posts, users } = useContext(DataContext);

  const renderPost = ({ item, index }: { item: Post; index: number }) => (
    <View style={styles.card}>
      <Text style={styles.title}>
        {index + 1}. {item.title}
      </Text>
      <Text>{item.body}</Text>
    </View>
  );

  const renderUser = ({ item, index }: { item: User; index: number }) => (
    <View style={styles.card}>
      <Text style={styles.title}>
        {index + 1}. {item.name}
      </Text>
      <Text>{item.email}</Text>
    </View>
  );

 
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  header: { fontSize: 18, fontWeight: "bold", marginTop: 20, color: 'red' },
  card: {
    padding: 10,
    marginVertical: 5,
    backgroundColor: "#f1f1f1",
    borderRadius: 5,
  },
  title: { 
    fontWeight: "bold"
},
});
