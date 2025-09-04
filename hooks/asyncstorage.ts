import AsyncStorage from '@react-native-async-storage/async-storage';

export type Obstacle = {
    id: string;
    title: string;
    description: string;
    latitude?: number;
    longitude?: number;
};

const STORAGE_KEY = 'obstacles';

// Génère un ID unique simple
function generateId() {
    return `${Date.now()}-${Math.floor(Math.random() * 100000)}`;
}

export async function loadObstacles(): Promise<Obstacle[]> {
    try {
        const data = await AsyncStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Erreur lors du chargement des obstacles:', error);
        return [];
    }
}

export async function saveObstacles(obstacles: Obstacle[]): Promise<void> {
    try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(obstacles));
    } catch (error) {
        console.error('Erreur lors de la sauvegarde des obstacles:', error);
    }
}

export async function addObstacle(obstacle: Omit<Obstacle, 'id'>): Promise<Obstacle> {
    const obstacles = await loadObstacles();
    const newObstacle: Obstacle = { id: generateId(), ...obstacle };
    await saveObstacles([...obstacles, newObstacle]);
    return newObstacle;
}

export async function removeObstacle(id: string): Promise<void> {
    const obstacles = await loadObstacles();
    await saveObstacles(obstacles.filter(o => o.id !== id));
}
