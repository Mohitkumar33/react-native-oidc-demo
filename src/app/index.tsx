import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Spacing } from "@/constants/theme";
import { useAuth } from "@/hooks/use-auth";
import { useTheme } from "@/hooks/use-theme";

export default function HomeScreen() {
  const { isAuthenticated, signIn, signOut } = useAuth();
  const theme = useTheme();

  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.content}>
            {isAuthenticated ? (
              <>
                {/* Authenticated status and heading */}
                <View style={styles.heading}>
                  <View style={styles.status}>
                    <View style={styles.statusDot} />

                    <ThemedText style={styles.statusText}>
                      Authenticated
                    </ThemedText>
                  </View>

                  <ThemedText type="title" style={styles.title}>
                    Welcome
                  </ThemedText>
                </View>

                {/* Authenticated actions */}
                <View style={styles.actions}>
                  <Pressable
                    accessibilityRole="button"
                    style={({ pressed }) => [
                      styles.button,
                      styles.primaryButton,
                      pressed && styles.pressed,
                    ]}
                  >
                    <ThemedText style={styles.primaryButtonText}>
                      View Accounts
                    </ThemedText>
                  </Pressable>

                  <Pressable
                    accessibilityRole="button"
                    onPress={signOut}
                    style={({ pressed }) => [
                      styles.button,
                      { borderColor: theme.backgroundSelected },
                      pressed && styles.pressed,
                    ]}
                  >
                    <ThemedText style={styles.buttonText}>Sign Out</ThemedText>
                  </Pressable>
                </View>
              </>
            ) : (
              <>
                {/* Signed-out heading */}
                <View style={styles.heading}>
                  <ThemedText type="title" style={styles.title}>
                    OIDC Demo
                  </ThemedText>

                  <ThemedText
                    themeColor="textSecondary"
                    style={styles.subtitle}
                  >
                    A mobile demo for exploring modern authentication flows.
                  </ThemedText>
                </View>

                {/* Sign-in button */}
                <Pressable
                  accessibilityRole="button"
                  onPress={signIn}
                  style={({ pressed }) => [
                    styles.button,
                    styles.primaryButton,
                    pressed && styles.pressed,
                  ]}
                >
                  <ThemedText style={styles.primaryButtonText}>
                    Sign in
                  </ThemedText>
                </Pressable>
              </>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  safeArea: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.four,
  },

  content: {
    width: "100%",
    maxWidth: 440,
    gap: 48,
  },

  heading: {
    alignItems: "flex-start",
    gap: Spacing.three,
  },

  title: {
    fontSize: 44,
    lineHeight: 50,
  },

  subtitle: {
    fontSize: 17,
    lineHeight: 26,
    fontWeight: "400",
  },

  status: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.two,
    borderRadius: 20,
    backgroundColor: "#E4F6EF",
    paddingHorizontal: 12,
    paddingVertical: 7,
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#16845B",
  },

  statusText: {
    color: "#16845B",
    fontSize: 13,
    lineHeight: 18,
    fontWeight: "700",
  },

  actions: {
    gap: 12,
  },

  button: {
    minHeight: 52,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.four,
  },

  primaryButton: {
    backgroundColor: "#2457D6",
    borderColor: "#2457D6",
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  buttonText: {
    fontSize: 16,
    fontWeight: "700",
  },

  pressed: {
    opacity: 0.78,
  },
});
