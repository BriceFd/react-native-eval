import { loadObstacles, Obstacle, removeObstacle } from "@/hooks/asyncstorage";
import { useFocusEffect, useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import {
    Alert,
    FlatList,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function ObstacleListScreen() {
    const [obstacles, setObstacles] = useState<Obstacle[]>([]);
    const router = useRouter();

    // Charger les obstacles quand la page est focus
    useFocusEffect(
        useCallback(() => {
            const fetchObstacles = async () => {
                const data = await loadObstacles();
                setObstacles(data);
            };
            fetchObstacles();
        }, [])
    );

    const handleRemove = (id: string) => {
        Alert.alert("Supprimer", "Voulez-vous supprimer cet obstacle ?", [
            { text: "Annuler", style: "cancel" },
            {
                text: "Supprimer",
                style: "destructive",
                onPress: async () => {
                    await removeObstacle(id);
                    setObstacles((prev) => prev.filter((o) => o.id !== id));
                },
            },
        ]);
    };

    const renderItem = ({ item }: { item: Obstacle }) => (
        <View style={styles.item}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.desc}>{item.description}</Text>
            {item.latitude && item.longitude && (
                <Text style={styles.coord}>
                    {item.latitude}, {item.longitude}
                </Text>
            )}
            <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => handleRemove(item.id)}
            >
                <Text style={styles.deleteButtonText}>Supprimer</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <SafeAreaView style={styles.safeContainer}>
            <View style={styles.container}>
                <TouchableOpacity
                    style={styles.addButton}
                    onPress={() => router.push("/ObstacleFormScreen")}
                >
                    <Text style={styles.addButtonText}>Ajouter un obstacle</Text>
                </TouchableOpacity>

                <FlatList
                    data={obstacles}
                    keyExtractor={(item) => item.id}
                    renderItem={renderItem}
                />

                {/* Contacts fixes */}
                <View style={styles.contacts}>
                    <Text style={styles.contactsTitle}>Contacts utiles :</Text>
                    <Text>Police : 17</Text>
                    <Text>Samu : 15</Text>
                    <Text>Pompiers : 18</Text>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeContainer: { flex: 1, backgroundColor: "#fff" },
    container: { flex: 1, padding: 20 },
    addButton: {
        backgroundColor: "#007AFF",
        padding: 15,
        borderRadius: 8,
        marginTop: 30,
        marginBottom: 15,
        alignItems: "center",
    },
    addButtonText: { color: "#fff", fontWeight: "bold" },
    item: {
        padding: 15,
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        marginBottom: 10,
    },
    title: { fontWeight: "bold" },
    desc: { marginTop: 5 },
    coord: { marginTop: 5, fontStyle: "italic", color: "#555" },
    deleteButton: {
        marginTop: 10,
        backgroundColor: "#FF3B30",
        padding: 8,
        borderRadius: 5,
        alignItems: "center",
    },
    deleteButtonText: { color: "#fff", fontWeight: "bold" },
    contacts: { marginTop: 20 },
    contactsTitle: { fontWeight: "bold", marginBottom: 5 },
});
