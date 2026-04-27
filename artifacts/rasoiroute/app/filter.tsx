import { Feather } from "@expo/vector-icons";
import { Stack, router } from "expo-router";
import React, { useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

type FoodPref = "Veg" | "Non-Veg" | "Both";

const DISTANCE_OPTIONS = ["Under 1 km", "Under 2 km", "Under 5 km", "Any"];
const RATING_OPTIONS = [
  { label: "4.5 +", value: 4.5 },
  { label: "4.0 +", value: 4.0 },
  { label: "3.5 +", value: 3.5 },
  { label: "Any", value: 0 },
];

export default function FilterScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [priceMin, setPriceMin] = useState(60);
  const [priceMax, setPriceMax] = useState(120);
  const [foodPref, setFoodPref] = useState<FoodPref>("Veg");
  const [distance, setDistance] = useState(DISTANCE_OPTIONS[1]!);
  const [rating, setRating] = useState(RATING_OPTIONS[1]!.value);

  const sliderMin = 50;
  const sliderMax = 200;
  const minPercent = ((priceMin - sliderMin) / (sliderMax - sliderMin)) * 100;
  const maxPercent = ((priceMax - sliderMin) / (sliderMax - sliderMin)) * 100;

  const webTopInset = Platform.OS === "web" ? 67 : 0;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ headerShown: false, presentation: "modal" }} />

      {/* Header */}
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top + webTopInset + 12,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <Pressable
          onPress={() => router.back()}
          style={[styles.iconBtn, { backgroundColor: colors.muted }]}
        >
          <Feather name="x" size={20} color={colors.foreground} />
        </Pressable>
        <Text style={[styles.title, { color: colors.foreground }]}>
          Filters
        </Text>
        <Pressable>
          <Text style={[styles.reset, { color: colors.primary }]}>Reset</Text>
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Price Range */}
        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
              Price per meal
            </Text>
            <Text style={[styles.priceLabel, { color: colors.primary }]}>
              ₹{priceMin} – ₹{priceMax}
            </Text>
          </View>

          <View style={styles.sliderTrackWrap}>
            <View
              style={[styles.sliderTrack, { backgroundColor: colors.border }]}
            />
            <View
              style={[
                styles.sliderRange,
                {
                  backgroundColor: colors.primary,
                  left: `${minPercent}%`,
                  right: `${100 - maxPercent}%`,
                },
              ]}
            />
            <View
              style={[
                styles.sliderThumb,
                {
                  backgroundColor: "#fff",
                  borderColor: colors.primary,
                  left: `${minPercent}%`,
                  marginLeft: -12,
                },
              ]}
            />
            <View
              style={[
                styles.sliderThumb,
                {
                  backgroundColor: "#fff",
                  borderColor: colors.primary,
                  left: `${maxPercent}%`,
                  marginLeft: -12,
                },
              ]}
            />
          </View>

          <View style={styles.sliderLabels}>
            <Text
              style={[styles.sliderHint, { color: colors.mutedForeground }]}
            >
              ₹{sliderMin}
            </Text>
            <Text
              style={[styles.sliderHint, { color: colors.mutedForeground }]}
            >
              ₹{sliderMax}+
            </Text>
          </View>

          <View style={styles.priceQuickRow}>
            {[
              { l: "Budget", min: 50, max: 80 },
              { l: "Mid", min: 80, max: 120 },
              { l: "Premium", min: 120, max: 200 },
            ].map((p) => (
              <Pressable
                key={p.l}
                onPress={() => {
                  setPriceMin(p.min);
                  setPriceMax(p.max);
                }}
                style={[
                  styles.quickChip,
                  {
                    backgroundColor:
                      priceMin === p.min && priceMax === p.max
                        ? colors.secondary
                        : colors.muted,
                    borderColor:
                      priceMin === p.min && priceMax === p.max
                        ? colors.primary
                        : "transparent",
                  },
                ]}
              >
                <Text
                  style={[
                    styles.quickChipText,
                    {
                      color:
                        priceMin === p.min && priceMax === p.max
                          ? colors.primary
                          : colors.foreground,
                    },
                  ]}
                >
                  {p.l}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View
          style={[styles.divider, { backgroundColor: colors.border }]}
        />

        {/* Food Preference */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
            Food preference
          </Text>
          <View style={styles.toggleRow}>
            {(["Veg", "Non-Veg", "Both"] as FoodPref[]).map((p) => {
              const isActive = foodPref === p;
              const tone =
                p === "Veg"
                  ? colors.success
                  : p === "Non-Veg"
                    ? colors.warning
                    : colors.primary;
              return (
                <Pressable
                  key={p}
                  onPress={() => setFoodPref(p)}
                  style={[
                    styles.toggleBtn,
                    {
                      backgroundColor: isActive ? tone : colors.muted,
                      borderColor: isActive ? tone : "transparent",
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.toggleDot,
                      {
                        backgroundColor: isActive ? "#fff" : tone,
                      },
                    ]}
                  />
                  <Text
                    style={[
                      styles.toggleText,
                      { color: isActive ? "#fff" : colors.foreground },
                    ]}
                  >
                    {p}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View
          style={[styles.divider, { backgroundColor: colors.border }]}
        />

        {/* Distance */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
            Distance
          </Text>
          <View style={styles.optionGrid}>
            {DISTANCE_OPTIONS.map((d) => {
              const isActive = distance === d;
              return (
                <Pressable
                  key={d}
                  onPress={() => setDistance(d)}
                  style={[
                    styles.optionChip,
                    {
                      backgroundColor: isActive
                        ? colors.secondary
                        : colors.muted,
                      borderColor: isActive ? colors.primary : "transparent",
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.optionText,
                      {
                        color: isActive ? colors.primary : colors.foreground,
                      },
                    ]}
                  >
                    {d}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View
          style={[styles.divider, { backgroundColor: colors.border }]}
        />

        {/* Rating */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
            Minimum rating
          </Text>
          <View style={styles.optionGrid}>
            {RATING_OPTIONS.map((r) => {
              const isActive = rating === r.value;
              return (
                <Pressable
                  key={r.label}
                  onPress={() => setRating(r.value)}
                  style={[
                    styles.optionChip,
                    {
                      backgroundColor: isActive
                        ? colors.secondary
                        : colors.muted,
                      borderColor: isActive ? colors.primary : "transparent",
                    },
                  ]}
                >
                  {r.value > 0 && (
                    <Feather
                      name="star"
                      size={12}
                      color={isActive ? colors.primary : colors.warning}
                    />
                  )}
                  <Text
                    style={[
                      styles.optionText,
                      {
                        color: isActive ? colors.primary : colors.foreground,
                      },
                    ]}
                  >
                    {r.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* Bottom apply */}
      <View
        style={[
          styles.bottomBar,
          {
            backgroundColor: colors.background,
            borderTopColor: colors.border,
            paddingBottom: 16 + (Platform.OS === "web" ? 34 : insets.bottom),
          },
        ]}
      >
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [
            styles.applyBtn,
            { backgroundColor: colors.primary, opacity: pressed ? 0.9 : 1 },
          ]}
        >
          <Text style={styles.applyText}>Show 24 results</Text>
          <Feather name="arrow-right" size={16} color="#fff" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 17,
    fontFamily: "Inter_700Bold",
  },
  reset: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 22,
    gap: 14,
  },
  sectionHead: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
  },
  priceLabel: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
  },
  sliderTrackWrap: {
    height: 24,
    justifyContent: "center",
    marginTop: 4,
  },
  sliderTrack: {
    height: 4,
    borderRadius: 2,
  },
  sliderRange: {
    position: "absolute",
    height: 4,
    borderRadius: 2,
  },
  sliderThumb: {
    position: "absolute",
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  sliderLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 4,
  },
  sliderHint: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
  },
  priceQuickRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 6,
  },
  quickChip: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: "center",
  },
  quickChipText: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  divider: {
    height: 1,
    marginHorizontal: 20,
  },
  toggleRow: {
    flexDirection: "row",
    gap: 10,
  },
  toggleBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1.5,
  },
  toggleDot: {
    width: 8,
    height: 8,
    borderRadius: 2,
  },
  toggleText: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  optionGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  optionChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1.5,
  },
  optionText: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  bottomBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
    paddingTop: 14,
    borderTopWidth: 1,
  },
  applyBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 16,
    borderRadius: 14,
  },
  applyText: {
    color: "#fff",
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
});
