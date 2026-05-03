import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Camera, Lock, CheckCircle } from 'lucide-react-native';

export default function CrushScreen() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const handleSimulatePurchase = () => {
    setIsUnlocked(true);
  };

  const handleSimulateUpload = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsComplete(true);
    }, 2000);
  };

  if (!isUnlocked) {
    return (
      <View style={styles.lockedContainer}>
        <Lock color="#e91e63" size={64} style={styles.lockIcon} />
        <Text style={styles.title}>Premium "Crush" Feature</Text>
        <Text style={styles.subtitle}>
          Upload a photo of your crush and interact with a highly personalized AI avatar that looks like her.
        </Text>
        <View style={styles.premiumFeaturesList}>
          <Text style={styles.featureItem}>✨ Advanced Face matching</Text>
          <Text style={styles.featureItem}>✨ Unlimited outfit changes</Text>
          <Text style={styles.featureItem}>✨ Custom personality tuning</Text>
        </View>
        <TouchableOpacity style={styles.purchaseButton} onPress={handleSimulatePurchase}>
          <Text style={styles.purchaseButtonText}>Unlock for ₹499/month</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Your Crush Avatar</Text>
      
      {!isComplete ? (
        <View style={styles.uploadSection}>
          <View style={styles.imagePlaceholder}>
             <Camera color="#aaa" size={48} />
             <Text style={styles.placeholderText}>No image selected</Text>
          </View>
          
          <TouchableOpacity 
            style={[styles.uploadButton, isProcessing && styles.processingButton]} 
            onPress={handleSimulateUpload}
            disabled={isProcessing}
          >
            <Text style={styles.uploadButtonText}>
              {isProcessing ? 'Analyzing Facial Features...' : 'Upload Reference Photo'}
            </Text>
          </TouchableOpacity>
          <Text style={styles.disclaimer}>
            Photos are processed securely to create the avatar model and are not stored permanently.
          </Text>
        </View>
      ) : (
        <View style={styles.successSection}>
           <CheckCircle color="#4CAF50" size={80} style={styles.successIcon} />
           <Text style={styles.successTitle}>Avatar Ready!</Text>
           <Text style={styles.successText}>
             Your custom AI avatar has been generated successfully. You can now chat with her and customize her outfits in the Customization tab.
           </Text>
           <TouchableOpacity style={styles.uploadButton} onPress={() => setIsComplete(false)}>
              <Text style={styles.uploadButtonText}>Create New Avatar</Text>
           </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    alignItems: 'center',
  },
  lockedContainer: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockIcon: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
  },
  premiumFeaturesList: {
    width: '100%',
    backgroundColor: '#fdf0f5',
    padding: 20,
    borderRadius: 12,
    marginBottom: 32,
  },
  featureItem: {
    fontSize: 16,
    color: '#e91e63',
    marginBottom: 8,
    fontWeight: '500',
  },
  purchaseButton: {
    backgroundColor: '#e91e63',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 30,
    width: '100%',
    alignItems: 'center',
  },
  purchaseButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  uploadSection: {
    width: '100%',
    alignItems: 'center',
    marginTop: 20,
  },
  imagePlaceholder: {
    width: 200,
    height: 250,
    backgroundColor: '#f5f5f5',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#ddd',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
  },
  placeholderText: {
    color: '#aaa',
    marginTop: 12,
  },
  uploadButton: {
    backgroundColor: '#333',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    marginBottom: 16,
  },
  processingButton: {
    backgroundColor: '#888',
  },
  uploadButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  disclaimer: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  successSection: {
    alignItems: 'center',
    marginTop: 40,
    width: '100%',
  },
  successIcon: {
    marginBottom: 24,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 16,
  },
  successText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
  },
});
