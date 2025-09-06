import { useEffect, useState } from "react";
import { FlatList, View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";

type Post = {
  id: number;
  title: string;
  body: string;
};

export default function ListeScreen() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json())
      .then(data => setPosts(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" />
        <Text>Chargement...</Text>
      </View>
    );
  }

  return (
    <View className="flex-1">
      <FlatList
        data={posts}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            className="p-4 border-b border-gray-300"
            onPress={() => router.push(`/detail/${item.id}` as any)}
          >
            <Text className="text-lg font-semibold">{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
