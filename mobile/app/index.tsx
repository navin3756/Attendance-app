import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function Home() {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                {/* Icon Container */}
                <View style={styles.iconContainer}>
                    <Text style={styles.icon}>📋</Text>
                </View>

                {/* Title */}
                <Text style={styles.title}>Attendance App</Text>
                <Text style={styles.subtitle}>Mobile</Text>

                {/* Status Badge */}
                <View style={styles.badge}>
                    <View style={styles.dot} />
                    <Text style={styles.badgeText}>Ready for Development</Text>
                </View>

                {/* Feature Cards */}
                <View style={styles.features}>
                    <View style={styles.featureCard}>
                        <Text style={styles.featureIcon}>✓</Text>
                        <Text style={styles.featureTitle}>Mark Attendance</Text>
                        <Text style={styles.featureDesc}>Quick check-in with one tap</Text>
                    </View>

                    <View style={styles.featureCard}>
                        <Text style={styles.featureIcon}>📊</Text>
                        <Text style={styles.featureTitle}>View History</Text>
                        <Text style={styles.featureDesc}>Track your attendance record</Text>
                    </View>

                    <View style={styles.featureCard}>
                        <Text style={styles.featureIcon}>🔔</Text>
                        <Text style={styles.featureTitle}>Notifications</Text>
                        <Text style={styles.featureDesc}>Get reminders for check-in</Text>
                    </View>
                </View>
            </View>
            <StatusBar style="light" />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1e1b4b',
    },
    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 24,
    },
    iconContainer: {
        width: 100,
        height: 100,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 24,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    icon: {
        fontSize: 48,
    },
    title: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#c084fc',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 20,
        color: 'rgba(192, 132, 252, 0.7)',
        marginBottom: 24,
    },
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(34, 197, 94, 0.15)',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 50,
        borderWidth: 1,
        borderColor: 'rgba(34, 197, 94, 0.3)',
        marginBottom: 40,
    },
    dot: {
        width: 8,
        height: 8,
        backgroundColor: '#22c55e',
        borderRadius: 4,
        marginRight: 8,
    },
    badgeText: {
        color: '#22c55e',
        fontWeight: '600',
        fontSize: 14,
    },
    features: {
        width: '100%',
        gap: 12,
    },
    featureCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    featureIcon: {
        fontSize: 24,
        marginBottom: 8,
    },
    featureTitle: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 4,
    },
    featureDesc: {
        color: 'rgba(192, 132, 252, 0.6)',
        fontSize: 13,
    },
});
