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

export default function WeatherForecastScreen() {
  const router = useRouter();

  const forecastData = [
    {
      day: 'Mon',
      highTemp: '25°',
      lowTemp: '18°',
      condition: 'sunny',
      riskLevel: 'Low',
    },
    {
      day: 'Tue',
      highTemp: '26°',
      lowTemp: '19°',
      condition: 'cloud',
      riskLevel: 'Low',
    },
    {
      day: 'Wed',
      highTemp: '24°',
      lowTemp: '17°',
      condition: 'rainy',
      riskLevel: 'Moderate',
    },
    {
      day: 'Thu',
      highTemp: '22°',
      lowTemp: '16°',
      condition: 'rainy',
      riskLevel: 'Moderate',
    },
    {
      day: 'Fri',
      highTemp: '23°',
      lowTemp: '17°',
      condition: 'cloud',
      riskLevel: 'Low',
    },
    {
      day: 'Sat',
      highTemp: '27°',
      lowTemp: '20°',
      condition: 'sunny',
      riskLevel: 'Low',
    },
    {
      day: 'Sun',
      highTemp: '28°',
      lowTemp: '21°',
      condition: 'sunny',
      riskLevel: 'Low',
    },
  ];

  const getIcon = (condition: string) => {
    const iconMap: Record<string, string> = {
      sunny: 'sunny',
      cloud: 'cloudy',
      rainy: 'rainy',
    };
    return iconMap[condition] || 'cloud';
  };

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
          <Text style={styles.headerTitle}>North America</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.mainTitle}>7 Days</Text>
          <Text style={styles.subtitle}>Forecasts</Text>
        </View>

        {/* Forecast List */}
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.forecastContainer}>
            {forecastData.map((item, index) => (
              <View key={index} style={styles.forecastCard}>
                <View style={styles.forecastLeft}>
                  <Text style={styles.dayText}>{item.day}</Text>
                  <Ionicons name={getIcon(item.condition)} size={28} color="#6BA7D9" />
                </View>

                <View style={styles.forecastCenter}>
                  <Text style={styles.tempText}>
                    <Text style={styles.highTemp}>{item.highTemp}</Text>
                    <Text style={styles.lowTemp}> / {item.lowTemp}</Text>
                  </Text>
                </View>

                <View style={styles.forecastRight}>
                  <Text style={styles.riskLabel}>{item.riskLevel}</Text>
                  <Text style={styles.riskValue}>Risk</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Health Info */}
          <View style={styles.healthSection}>
            <View style={styles.healthText}>
              <Text style={styles.healthTitle}>Slow Health Risk</Text>
              <Text style={styles.healthDesc}>Season: 2-30pm</Text>
            </View>
            <TouchableOpacity style={styles.seeMore}>
              <Text style={styles.seeMoreText}>See more</Text>
              <Ionicons name="chevron-forward" size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {/* Action Buttons */}
          <View style={styles.buttonGroup}>
            <TouchableOpacity
              style={styles.buttonSecondary}
              onPress={() => router.back()}>
              <Text style={styles.buttonSecondaryText}>Previous</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.buttonPrimary}
              onPress={() => router.push('/weather-intro')}>
              <Text style={styles.buttonPrimaryText}>Start Over</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* Bottom Navigation Dots */}
        <View style={styles.footer}>
          <View style={styles.dotContainer}>
            <View style={styles.dot} />
            <View style={styles.dot} />
            <View style={[styles.dot, styles.activeDot]} />
          </View>
        </View>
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
    marginBottom: 12,
    paddingTop: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  titleSection: {
    marginBottom: 20,
  },
  mainTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFD700',
  },
  forecastContainer: {
    gap: 12,
    marginBottom: 20,
  },
  forecastCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  forecastLeft: {
    alignItems: 'center',
    gap: 8,
    width: 50,
  },
  dayText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  forecastCenter: {
    flex: 1,
    alignItems: 'center',
  },
  tempText: {
    fontSize: 14,
  },
  highTemp: {
    color: '#FFD700',
    fontWeight: '600',
  },
  lowTemp: {
    color: '#A0A0A0',
    fontWeight: '500',
  },
  forecastRight: {
    alignItems: 'center',
    gap: 2,
  },
  riskLabel: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '500',
  },
  riskValue: {
    color: '#B0B0B0',
    fontSize: 11,
  },
  healthSection: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  healthText: {
    flex: 1,
  },
  healthTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  healthDesc: {
    color: '#B0B0B0',
    fontSize: 12,
  },
  seeMore: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  seeMoreText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '500',
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  buttonPrimary: {
    backgroundColor: '#FFD700',
    borderRadius: 12,
    paddingVertical: 12,
    flex: 1,
    alignItems: 'center',
  },
  buttonPrimaryText: {
    color: '#4B3278',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonSecondary: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 12,
    paddingVertical: 12,
    flex: 1,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  buttonSecondaryText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 16,
  },
  dotContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  activeDot: {
    backgroundColor: '#FFFFFF',
  },
});
