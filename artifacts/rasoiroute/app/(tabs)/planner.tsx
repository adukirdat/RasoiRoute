import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AI_PLAN_SUGGESTIONS } from "@/constants/messData";
import { useColors } from "@/hooks/useColors";

export default function PlannerScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [budget, setBudget] = useState("3500");
  const [location, setLocation] = useState("Kothrud, Pune");
  const [preference, setPreference] = useState("Veg, lots of variety");
  const [generating, setGenerating] = useState(false);
  const [hasResults, setHasResults] = useState(false);

  const onGenerate = () => {
    setGenerating(true);
    setHasResults(false);
    setTimeout(() => {
      setGenerating(false);
      setHasResults(true);
    }, 1200);
  };

  const webTopInset = Platform.OS === "web" ? 67 : 0;
  const webBottomInset = Platform.OS === "web" ? 100 : 90;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top + webTopInset + 8,
          paddingBottom: webBottomInset,
        }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Hero */}
        <View style={styles.hero}>
          <View style={[styles.heroIcon, { backgroundColor: "#DBEAFE" }]}>
            <Feather name="zap" size={22} color="#3B82F6" />
          </View>
          <Text style={[styles.heroTitle, { color: colors.foreground }]}>
            AI Meal Planner
          </Text>
          <Text style={[styles.heroSub, { color: colors.mutedForeground }]}>
            Tell us your budget and preferences. We'll suggest the best mess
            options for the month.
          </Text>
        </View>

        {/* Form Card */}
        <View
          style={[
            styles.formCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          <View style={styles.field}>
            <Text style={[styles.label, { color: colors.foreground }]}>
              Monthly budget
            </Text>
            <View
              style={[
                styles.inputWrap,
                { backgroundColor: colors.muted, borderColor: colors.border },
              ]}
            >
              <Text style={[styles.prefix, { color: colors.mutedForeground }]}>
                ₹
              </Text>
              <TextInput
                value={budget}
                onChangeText={setBudget}
                keyboardType="numeric"
                placeholder="3500"
                placeholderTextColor={colors.mutedForeground}
                style={[styles.input, { color: colors.foreground }]}
              />
            </View>
          </View>

          <View style={styles.field}>
            <Text style={[styles.label, { color: colors.foreground }]}>
              Location
            </Text>
            <View
              style={[
                styles.inputWrap,
                { backgroundColor: colors.muted, borderColor: colors.border },
              ]}
            >
              <Feather
                name="map-pin"
                size={14}
                color={colors.mutedForeground}
              />
              <TextInput
                value={location}
                onChangeText={setLocation}
                placeholder="Area, city"
                placeholderTextColor={colors.mutedForeground}
                style={[styles.input, { color: colors.foreground }]}
              />
            </View>
          </View>

          <View style={styles.field}>
            <Text style={[styles.label, { color: colors.foreground }]}>
              Preference
            </Text>
            <View
              style={[
                styles.inputWrap,
                { backgroundColor: colors.muted, borderColor: colors.border },
              ]}
            >
              <Feather
                name="heart"
                size={14}
                color={colors.mutedForeground}
              />
              <TextInput
                value={preference}
                onChangeText={setPreference}
                placeholder="Veg, spicy, low-oil…"
                placeholderTextColor={colors.mutedForeground}
                style={[styles.input, { color: colors.foreground }]}
              />
            </View>
          </View>

          <Pressable
            onPress={onGenerate}
            disabled={generating}
            style={({ pressed }) => [
              styles.generateBtn,
              {
                backgroundColor: colors.primary,
                opacity: generating ? 0.7 : pressed ? 0.9 : 1,
              },
            ]}
          >
            {generating ? (
              <>
                <ActivityIndicator color="#fff" size="small" />
                <Text style={styles.generateBtnText}>Thinking…</Text>
              </>
            ) : (
              <>
                <Feather name="zap" size={16} color="#fff" />
                <Text style={styles.generateBtnText}>Generate Plan</Text>
              </>
            )}
          </Pressable>
        </View>

        {/* Results */}
        {hasResults && (
          <View style={styles.resultsSection}>
            <View style={styles.resultsHeader}>
              <Text
                style={[styles.resultsTitle, { color: colors.foreground }]}
              >
                Your top matches
              </Text>
              <Text
                style={[styles.resultsSub, { color: colors.mutedForeground }]}
              >
                Based on ₹{budget} budget · {location}
              </Text>
            </View>

            {AI_PLAN_SUGGESTIONS.map((s, idx) => (
              <Pressable
                key={s.id}
                onPress={() => router.push(`/mess/${idx + 1}`)}
                style={({ pressed }) => [
                  styles.suggestionCard,
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.border,
                    opacity: pressed ? 0.95 : 1,
                  },
                ]}
              >
                <View style={styles.suggestionTop}>
                  <View style={styles.rankCircle}>
                    <Text
                      style={[
                        styles.rankText,
                        { color: colors.mutedForeground },
                      ]}
                    >
                      #{idx + 1}
                    </Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text
                      style={[
                        styles.suggestionTitle,
                        { color: colors.foreground },
                      ]}
                    >
                      {s.title}
                    </Text>
                    <View
                      style={[
                        styles.badge,
                        { backgroundColor: `${s.badgeColor}20` },
                      ]}
                    >
                      <Text
                        style={[styles.badgeText, { color: s.badgeColor }]}
                      >
                        {s.badge}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.matchWrap}>
                    <Text style={[styles.matchPercent, { color: colors.success }]}>
                      {s.matchPercent}%
                    </Text>
                    <Text
                      style={[
                        styles.matchLabel,
                        { color: colors.mutedForeground },
                      ]}
                    >
                      match
                    </Text>
                  </View>
                </View>

                <Text
                  style={[
                    styles.suggestionReason,
                    { color: colors.mutedForeground },
                  ]}
                >
                  {s.reason}
                </Text>

                <View
                  style={[styles.divider, { backgroundColor: colors.border }]}
                />

                <View style={styles.suggestionFooter}>
                  <View>
                    <Text
                      style={[
                        styles.priceLabel,
                        { color: colors.mutedForeground },
                      ]}
                    >
                      Monthly cost
                    </Text>
                    <Text
                      style={[styles.priceValue, { color: colors.foreground }]}
                    >
                      ₹{s.price.toLocaleString()}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.viewBtn,
                      { backgroundColor: colors.secondary },
                    ]}
                  >
                    <Text
                      style={[styles.viewBtnText, { color: colors.primary }]}
                    >
                      View details
                    </Text>
                    <Feather
                      name="arrow-right"
                      size={14}
                      color={colors.primary}
                    />
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        )}

        {!hasResults && !generating && (
          <View style={styles.emptyState}>
            <View
              style={[styles.emptyIcon, { backgroundColor: colors.muted }]}
            >
              <Feather
                name="cpu"
                size={24}
                color={colors.mutedForeground}
              />
            </View>
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
              Ready when you are
            </Text>
            <Text
              style={[styles.emptyText, { color: colors.mutedForeground }]}
            >
              Fill in the details above and tap{"\n"}Generate Plan to get suggestions
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  hero: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    paddingTop: 8,
  },
  heroIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  heroTitle: {
    fontSize: 26,
    fontFamily: "Inter_700Bold",
    marginBottom: 6,
  },
  heroSub: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    lineHeight: 20,
  },
  formCard: {
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    gap: 16,
  },
  field: {
    gap: 8,
  },
  label: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
  },
  prefix: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontFamily: "Inter_500Medium",
    paddingVertical: 12,
  },
  generateBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 4,
  },
  generateBtnText: {
    color: "#fff",
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  resultsSection: {
    paddingHorizontal: 20,
    paddingTop: 28,
    gap: 12,
  },
  resultsHeader: {
    marginBottom: 4,
  },
  resultsTitle: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
  },
  resultsSub: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  suggestionCard: {
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    gap: 12,
  },
  suggestionTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  rankCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#F5F5F7",
    alignItems: "center",
    justifyContent: "center",
  },
  rankText: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
  },
  suggestionTitle: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
  },
  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginTop: 4,
  },
  badgeText: {
    fontSize: 10,
    fontFamily: "Inter_700Bold",
    letterSpacing: 0.3,
  },
  matchWrap: {
    alignItems: "flex-end",
  },
  matchPercent: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
  },
  matchLabel: {
    fontSize: 10,
    fontFamily: "Inter_500Medium",
  },
  suggestionReason: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    lineHeight: 19,
  },
  divider: {
    height: 1,
  },
  suggestionFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  priceLabel: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
  },
  priceValue: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    marginTop: 2,
  },
  viewBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 10,
  },
  viewBtnText: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  emptyState: {
    alignItems: "center",
    paddingHorizontal: 40,
    paddingTop: 40,
  },
  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
    marginBottom: 6,
  },
  emptyText: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    lineHeight: 19,
  },
});
