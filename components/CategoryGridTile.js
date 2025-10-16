import { View, Text, Pressable, StyleSheet, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
// import { useNavigation } from "@react-navigation/native";

function CategoryGridTile({ title, color, onPress }) {
  // const navigation = useNavigation(); // we can use this when we dont have navigation prop yeah we can pass from parent component too but this is an alternative which we can use.
  return (
    <View style={styles.gridItem}>
      <Pressable
        android_ripple={{ color: "rgba(255,255,255,0.15)" }}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
        ]}
        onPress={onPress}
      >
        <View style={[styles.innerContainer, { backgroundColor: color }]}>
          <View style={styles.iconContainer}>
            <Ionicons name="fast-food-outline" size={34} color="#fff" />
          </View>
          <Text style={styles.title}>{title}</Text>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  gridItem: {
    flex: 1,
    margin: 14,
    height: 160,
    borderRadius: 18,
    overflow: Platform.OS === "android" ? "hidden" : "visible",
    backgroundColor: "#fff",
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
  },
  button: {
    flex: 1,
    borderRadius: 18,
  },
  buttonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.97 }],
  },
  innerContainer: {
    flex: 1,
    borderRadius: 18,
    padding: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  iconContainer: {
    marginBottom: 10,
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 10,
    borderRadius: 50,
  },
  title: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 18,
    textAlign: "center",
    letterSpacing: 0.5,
    textShadowColor: "rgba(0,0,0,0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
});

export default CategoryGridTile;
