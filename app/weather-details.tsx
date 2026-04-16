import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    ImageBackground,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function WeatherDetailsScreen() {
  const router = useRouter();

  const hourlyData = [
    { time: '10:00', temp: '22°' },
    { time: '11:00', temp: '24°' },
    { time: '12:00', temp: '25°' },
    { time: '13:00', temp: '26°' },
  ];

  return (
    <ImageBackground
      source={require('@/assets/images/partial-react-logo.png')}
      style={styles.container}
      blurRadius={3}>
      <View style={styles.overlay}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Weather Today</Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Weather Icon and Temp */}
          <View style={styles.weatherSection}>
            <Text style={styles.temperature}>19°</Text>
            <Text style={styles.weatherStatus}>Freezing Rain</Text>
            <Text style={styles.weatherRange}>Min: 24° - Min: 8°</Text>
          </View>

          {/* City Info Card */}
          <View style={styles.cityCard}>
            <View style={styles.cityContent}>
              <Ionicons name="location-sharp" size={20} color="#4B3278" />
              <Text style={styles.cityName}>Sacramento, CA</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#4B3278" />
          </View>

          {/* Hourly Forecast */}
          <View style={styles.hourlySection}>
            <Text style={styles.sectionTitle}>Hourly Forecast</Text>
            <View style={styles.hourlyGrid}>
              {hourlyData.map((item, index) => (
                <View key={index} style={styles.hourlyCard}>
                  <Text style={styles.hourlyTime}>{item.time}</Text>
                  <Ionicons name="rainy" size={24} color="#6BA7D9" />
                  <Text style={styles.hourlyTemp}>{item.temp}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Navigation Button */}
          <TouchableOpacity
            style={styles.nextButton}
            onPress={() => router.push('/weather-forecast')}>
            <Text style={styles.nextButtonText}>Next</Text>
            <Ionicons name="chevron-forward" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </ScrollView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(75, 50, 120, 0.92)',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingTop: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  weatherSection: {
    alignItems: 'center',
    marginVertical: 30,
  },
  temperature: {
    fontSize: 72,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  weatherStatus: {
    fontSize: 18,
    color: '#E8E8E8',
    marginTop: 8,
  },
  weatherRange: {
    fontSize: 14,
    color: '#B0B0B0',
    marginTop: 4,
  },
  cityCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 24,
  },
  cityContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cityName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },
  hourlySection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  hourlyGrid: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
  },
  hourlyCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    flex: 1,
  },
  hourlyTime: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 8,
  },
  hourlyTemp: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
  },
  nextButton: {
    backgroundColor: '#FFD700',
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 14,
    marginBottom: 30,
    gap: 8,
  },
  nextButtonText: {
    color: '#4B3278',
    fontSize: 18,
    fontWeight: '600',
  },
});
