import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Heart, MessageCircle, Sliders, Star } from 'lucide-react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Welcome back,</Text>
        <Text style={styles.title}>Your AI Companion</Text>
      </View>

      <View style={styles.cardContainer}>
        <View style={styles.mainCard}>
          <View style={styles.avatarPlaceholder}>
             <Heart color="#e91e63" size={60} />
             <Text style={styles.avatarText}>Priya (AI)</Text>
          </View>
        </View>
      </View>

      <View style={styles.actionGrid}>
        <TouchableOpacity 
          style={styles.actionButton} 
          onPress={() => navigation.navigate('Chat')}
        >
          <MessageCircle color="#fff" size={24} />
          <Text style={styles.actionText}>Chat Now</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.actionButton, styles.secondaryAction]} 
          onPress={() => navigation.navigate('Customize')}
        >
          <Sliders color="#e91e63" size={24} />
          <Text style={[styles.actionText, styles.secondaryActionText]}>Customize</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.premiumBanner}>
        <View style={styles.premiumContent}>
          <Star color="#FFD700" size={24} />
          <View style={styles.premiumTextContainer}>
            <Text style={styles.premiumTitle}>Unlock the Crush Feature</Text>
            <Text style={styles.premiumSubtitle}>Create an AI that looks just like her</Text>
          </View>
        </View>
        <TouchableOpacity 
          style={styles.premiumButton}
          onPress={() => navigation.navigate('Crush')}
        >
          <Text style={styles.premiumButtonText}>Upgrade</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fafafa',
    padding: 20,
  },
  header: {
    marginTop: 40,
    marginBottom: 24,
  },
  greeting: {
    fontSize: 16,
    color: '#666',
    marginBottom: 4,
  },
  title: { 
    fontSize: 28, 
    fontWeight: 'bold',
    color: '#333',
  },
  cardContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  mainCard: {
    width: '100%',
    height: 300,
    backgroundColor: '#fdf0f5',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#e91e63',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  avatarPlaceholder: {
    alignItems: 'center',
  },
  avatarText: {
    marginTop: 16,
    fontSize: 20,
    fontWeight: '600',
    color: '#e91e63',
  },
  actionGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#e91e63',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 16,
    marginRight: 8,
  },
  secondaryAction: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e91e63',
    marginRight: 0,
    marginLeft: 8,
  },
  actionText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  secondaryActionText: {
    color: '#e91e63',
  },
  premiumBanner: {
    backgroundColor: '#333',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  premiumContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  premiumTextContainer: {
    marginLeft: 12,
    flex: 1,
  },
  premiumTitle: {
    color: '#FFD700',
    fontSize: 16,
    fontWeight: 'bold',
  },
  premiumSubtitle: {
    color: '#aaa',
    fontSize: 12,
    marginTop: 2,
  },
  premiumButton: {
    backgroundColor: '#FFD700',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  premiumButtonText: {
    color: '#333',
    fontWeight: 'bold',
    fontSize: 14,
  }
});
