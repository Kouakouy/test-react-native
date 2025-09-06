import {useEffect, useState} from "react";
import {View, Text,} from "react-native";
import { useLocalSearchParams } from "expo-router";

type Post = {
    id: number;
    title: string;
    body: string;
};

export default function Detailscreen() {
    const { id } = useLocalSearchParams <{ id: string}>();
    const [post, setPost]= useState<Post | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect (() =>{
        if (!id) return;
    fetch("https://jsonplaceholder.typicode.com/posts/" + id)
      .then(res => res.json())
      .then(data => setPost(data))
      .finally(() => setLoading(false));
  }, [id]);
    
    if (loading){
        return (
            <View className = "fex-1 justify-center">
                <Text></Text>
            </View>
        );
    }
       
    return (
        <View className = "fex-1">  
            <Text> {post?.title}</Text>
            <Text> {post?.body}</Text>
        </View>
       );
}