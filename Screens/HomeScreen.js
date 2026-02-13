import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  Dimensions,
  TouchableOpacity,
  ActivityIndicator
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const { width } = Dimensions.get("screen");

export default function HomeScreen() {

  const [user, setUser] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("Dogs");
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadUser();
  }, []);

  useEffect(() => {
    fetchPets();
  }, [selectedCategory]);

  const loadUser = async () => {
    const userData = await AsyncStorage.getItem("user");
    setUser(JSON.parse(userData));
  };

  // ⭐ FETCH PETS FROM BACKEND
  const fetchPets = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `https://petadoptapp-3wz5.onrender.com/api/pets/category/${selectedCategory}`
      );

      const data = await response.json();

      setPets(data);
      setLoading(false);

    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  // ⭐ Slider Images
  const sliderImages = [
    { id: "1", image: "https://cdn.dribbble.com/userupload/2841504/file/original-3315cd86212390c4241a2fc98edf51ad.jpg" },
    { id: "2", image: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/3a1fb4169601075.644fdce41162b.jpg" },
    { id: "3", image: "https://media.istockphoto.com/id/1437973980/vector/adopt-me-poster-with-cute-dog-in-cardboard-box-colorful-vector-banner-template-with-cartoon.jpg" },
    { id: "4", image: "https://i.pinimg.com/736x/bf/41/ba/bf41bad90aff500cf21a45071b0e1f72.jpg" },
  ];

  // ⭐ Categories
  const categories = [
    { id: "1", name: "Dogs", image: "https://cdn-icons-png.flaticon.com/512/616/616408.png" },
    { id: "2", name: "Fish", image: "https://cdn-icons-png.flaticon.com/512/7751/7751276.png" },
    { id: "3", name: "Cats", image: "https://cdn-icons-png.flaticon.com/512/616/616430.png" },
    { id: "4", name: "Birds", image: "https://cdn-icons-png.flaticon.com/512/5980/5980620.png" }
  ];

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>

        <View>
          <Text style={styles.welcomeText}>Welcome,</Text>
          <Text style={styles.userName}>
            {user?.name || "Guest"}
          </Text>
        </View>

        {user?.profileImage ? (
          <Image source={{ uri: user.profileImage }} style={styles.profileImage} />
        ) : (
          <View style={styles.profileCircle}>
            <Text style={styles.profileText}>
              {user?.name?.charAt(0)?.toUpperCase()}
            </Text>
          </View>
        )}

      </View>

      {/* Slider */}
      <View style={{ marginTop: 20 }}>
        <FlatList
          data={sliderImages}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Image source={{ uri: item.image }} style={styles.sliderImage} />
          )}
        />
      </View>

      {/* Category Section */}
      <View style={{ marginTop: 25 }}>

        <Text style={styles.categoryTitle}>Category</Text>

        <FlatList
          data={categories}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {

            const isSelected = selectedCategory === item.name;

            return (
              <TouchableOpacity
                onPress={() => setSelectedCategory(item.name)}
                style={[
                  styles.categoryCard,
                  isSelected && styles.selectedCategory
                ]}
              >
                <Image source={{ uri: item.image }} style={styles.categoryImage} />
                <Text style={styles.categoryText}>{item.name}</Text>
              </TouchableOpacity>
            );
          }}
        />
      </View>

      {/* ⭐ PET LIST */}
      {loading ? (
        <ActivityIndicator size="large" style={{ marginTop: 30 }} />
      ) : (
        <FlatList
          data={pets}
          keyExtractor={(item) => item._id}
          numColumns={2}
          contentContainerStyle={{ marginTop: 20 }}
          renderItem={({ item }) => (
            <View style={styles.petCard}>
              <Image source={{ uri: item.image }} style={styles.petImage} />

              <Text style={styles.petName}>{item.name}</Text>

              <Text style={styles.petBreed}>
                {item.breed} • {item.age} YRS
              </Text>
            </View>
          )}
        />
      )}

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
  },

  welcomeText: {
    fontSize: 18,
    color: "gray",
  },

  userName: {
    fontSize: 24,
    fontWeight: "bold",
  },

  profileCircle: {
    width: 45,
    height: 45,
    borderRadius: 50,
    backgroundColor: "#ddd",
    justifyContent: "center",
    alignItems: "center",
  },

  profileText: {
    fontSize: 18,
    fontWeight: "bold",
  },

  profileImage: {
    width: 45,
    height: 45,
    borderRadius: 50,
  },

  sliderImage: {
    width: width * 0.9,
    height: 230,
    borderRadius: 15,
    marginRight: 15,
  },

  categoryTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
  },

  categoryCard: {
    width: 85,
    height: 90,
    backgroundColor: "#f3e5c3",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },

  selectedCategory: {
    backgroundColor: "#f4a300"
  },

  categoryImage: {
    width: 40,
    height: 40,
    marginBottom: 5
  },

  categoryText: {
    fontSize: 14,
    fontWeight: "500"
  },

  petCard: {
    flex: 1,
    margin: 8,
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 10,
    elevation: 3
  },

  petImage: {
    width: "100%",
    height: 130,
    borderRadius: 12
  },

  petName: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 5
  },

  petBreed: {
    fontSize: 12,
    color: "gray"
  }

});
