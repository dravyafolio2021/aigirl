import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';

const OUTFITS = ['Casual', 'Traditional Indian', 'Glamorous', 'Sporty', 'Elegant'];
const POSES = ['Selfie', 'Full Body', 'Sitting', 'Action', 'Candid'];
const PERSONALITIES = ['Sweet', 'Sassy', 'Intellectual', 'Bold & Playful', 'Shy'];

export default function CustomizationScreen() {
  const [selectedOutfit, setSelectedOutfit] = useState('Casual');
  const [selectedPose, setSelectedPose] = useState('Selfie');
  const [selectedPersonality, setSelectedPersonality] = useState('Sweet');
  const [useHindi, setUseHindi] = useState(false);

  const renderSection = (title, options, selected, onSelect) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.optionsContainer}>
        {options.map((option) => (
          <TouchableOpacity
            key={option}
            style={[styles.optionButton, selected === option && styles.selectedOption]}
            onPress={() => onSelect(option)}
          >
            <Text style={[styles.optionText, selected === option && styles.selectedOptionText]}>
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.headerTitle}>Customize Your AI Girlfriend</Text>
      
      {renderSection('Style & Outfit', OUTFITS, selectedOutfit, setSelectedOutfit)}
      {renderSection('Photo Pose', POSES, selectedPose, setSelectedPose)}
      {renderSection('Personality', PERSONALITIES, selectedPersonality, setSelectedPersonality)}

      <View style={styles.switchSection}>
        <Text style={styles.sectionTitle}>Speak in Hinglish/Hindi</Text>
        <Switch
          value={useHindi}
          onValueChange={setUseHindi}
          trackColor={{ false: '#767577', true: '#f48fb1' }}
          thumbColor={useHindi ? '#e91e63' : '#f4f3f4'}
        />
      </View>

      <TouchableOpacity style={styles.saveButton}>
        <Text style={styles.saveButtonText}>Save Preferences</Text>
      </TouchableOpacity>
      
      <Text style={styles.noteText}>
        Note: Avatar generation enforces safe boundaries. Bold requests will be adapted artistically.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 24,
    textAlign: 'center',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#555',
    marginBottom: 12,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  optionButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#f9f9f9',
    marginBottom: 8,
  },
  selectedOption: {
    backgroundColor: '#e91e63',
    borderColor: '#e91e63',
  },
  optionText: {
    color: '#555',
    fontSize: 14,
  },
  selectedOptionText: {
    color: '#fff',
    fontWeight: '600',
  },
  switchSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  saveButton: {
    backgroundColor: '#e91e63',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  noteText: {
    fontSize: 12,
    color: '#888',
    textAlign: 'center',
    marginBottom: 40,
    fontStyle: 'italic',
  },
});
