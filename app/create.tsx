import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { AwesomeButton } from "@/components/AwesomeButton";
import { useStoryGenerator } from "@/hooks/useStoryGenerator";

export default function CreateScreen() {
  const { generateOne, generateBatch, isGenerating, status, error } = useStoryGenerator();

  const navigateToMenu = () => {
    router.replace('/menu');
  };

  return (
    <View style={styles.container}>
      <View style={styles.actions}>
        <AwesomeButton
          onPress={isGenerating ? undefined : generateOne}
          variant="primary"
          style={[styles.button, isGenerating && styles.disabled]}
        >
          Create Story
        </AwesomeButton>
        <AwesomeButton
          onPress={isGenerating ? undefined : () => generateBatch(5)}
          variant="secondary"
          style={[styles.button, isGenerating && styles.disabled]}
        >
          Create 5 Stories
        </AwesomeButton>
        <AwesomeButton
          onPress={navigateToMenu}
          variant="default"
          style={styles.button}
        >
          Go Back
        </AwesomeButton>
      </View>

      {isGenerating && <ActivityIndicator size="large" color="#ffffff" style={styles.feedback} />}
      {status ? <Text style={styles.statusText}>{status}</Text> : null}
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: '#1e3a8a',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  actions: {
    width: '100%',
    maxWidth: 260,
  },
  button: {
    marginBottom: 14,
  },
  disabled: {
    opacity: 0.6,
  },
  feedback: {
    marginTop: 12,
  },
  statusText: {
    marginTop: 12,
    color: '#ffffff',
    textAlign: 'center',
    fontSize: 15,
  },
  errorText: {
    marginTop: 10,
    color: '#fecaca',
    textAlign: 'center',
    fontSize: 14,
  },
});
