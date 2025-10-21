import {Link, Stack} from 'expo-router';
import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function NotFoundScreen() {
    return (
        <ThemedView style={styles.container}>
            <ThemedText type="title">404 - Not Found</ThemedText>
            <ThemedText style={styles.description}>
                The requested page could not be found.
            </ThemedText>
            <Link href="/">
                <ThemedText type="subtitle">Go to Home Screen</ThemedText>
            </Link>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
    },
    description: {
        marginVertical: 16,
        textAlign: 'center',
    },
});