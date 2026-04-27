import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { MESS_LIST } from "@/constants/messData";
import { useColors } from "@/hooks/useColors";

export default function MapScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [selectedId, setSelectedId] = useState<string>(MESS_LIST[0]?.id ?? "");
  const selected = MESS_LIST.find((m) => m.id === selectedId);

  const webTopInset = Platform.OS === "web" ? 67 : 0;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      {/* Map placeholder background */}
      <View style={styles.mapBg}>
        {/* Grid lines mimicking map roads */}
        {Array.from({ length: 8 }).map((_, i) => (
          <View
            key={`h${i}`}
            style={[
              styles.gridLine,
              {
                top: `${(i + 1) * 11}%`,
                height: 1,
                width: "100%",
                backgroundColor: "#E2E8F0",
              },
            ]}
          />
        ))}
        {Array.from({ length: 6 }).map((_, i) => (
          <View
            key={`v${i}`}
            style={[
              styles.gridLine,
              {
                left: `${(i + 1) * 14}%`,
                width: 1,
                height: "100%",
                backgroundColor: "#E2E8F0",
              },
            ]}
          />
        ))}
        {/* Curved "roads" */}
        <View style={[styles.road, { top: "22%", transform: [{ rotate: "8deg" }] }]} />
        <View style={[styles.road, { top: "55%", transform: [{ rotate: "-12deg" }] }]} />
        <View
          style={[
            styles.road,
            { top: "78%", transform: [{ rotate: "5deg" }], width: "120%", left: "-10%" },
          ]}
        />

        {/* Location of user */}
        <View style={[styles.userPin, { left: "48%", top: "45%" }]}>
          <View style={[styles.userDot, { backgroundColor: colors.primary }]} />
          <View
            style={[styles.userPulse, { borderColor: colors.primary }]}
          />
        </View>

        {/* Mess pins */}
        {MESS_LIST.map((m) => {
          const isSelected = m.id === selectedId;
          return (
            <Pressable
              key={m.id}
              onPress={() => setSelectedId(m.id)}
              style={[
                styles.pin,
                {
                  left: `${m.pin.x * 100}%`,
                  top: `${m.pin.y * 100}%`,
                  transform: [{ scale: isSelected ? 1.15 : 1 }],
                },
              ]}
            >
              <View
                style={[
                  styles.pinBubble,
                  {
                    backgroundColor: isSelected
                      ? colors.foreground
                      : colors.primary,
                    borderColor: "#fff",
                  },
                ]}
              >
                <Text style={styles.pinText}>₹{m.pricePerMeal}</Text>
              </View>
              <View
                style={[
                  styles.pinTip,
                  {
                    borderTopColor: isSelected
                      ? colors.foreground
                      : colors.primary,
                  },
                ]}
              />
            </Pressable>
          );
        })}
      </View>

      {/* Top header overlay */}
      <View
        style={[
          styles.topBar,
          { top: insets.top + webTopInset + 8, paddingHorizontal: 20 },
        ]}
      >
        <Pressable
          onPress={() => router.back()}
          style={[styles.iconBtn, { backgroundColor: colors.card }]}
        >
          <Feather name="chevron-left" size={20} color={colors.foreground} />
        </Pressable>

        <View style={[styles.searchPill, { backgroundColor: colors.card }]}>
          <Feather name="search" size={16} color={colors.mutedForeground} />
          <Text style={[styles.searchText, { color: colors.foreground }]}>
            Search this area
          </Text>
        </View>

        <Pressable
          style={[styles.iconBtn, { backgroundColor: colors.card }]}
        >
          <Feather name="navigation" size={18} color={colors.primary} />
        </Pressable>
      </View>

      {/* Floating filter button */}
      <Pressable
        onPress={() => router.push("/filter")}
        style={({ pressed }) => [
          styles.floatingFilter,
          {
            backgroundColor: colors.foreground,
            opacity: pressed ? 0.9 : 1,
          },
        ]}
      >
        <Feather name="sliders" size={16} color="#fff" />
        <Text style={styles.floatingFilterText}>Filters</Text>
        <View style={[styles.filterBadge, { backgroundColor: colors.primary }]}>
          <Text style={styles.filterBadgeText}>3</Text>
        </View>
      </Pressable>

      {/* Bottom sheet preview */}
      {selected && (
        <View
          style={[
            styles.bottomSheet,
            {
              backgroundColor: colors.card,
              paddingBottom: 24 + (Platform.OS === "web" ? 100 : insets.bottom + 80),
            },
          ]}
        >
          <View style={styles.handle} />

          <View style={styles.sheetHeader}>
            <View style={[styles.sheetThumb, { backgroundColor: selected.imageColor }]}>
              <Text style={[styles.sheetThumbText, { color: colors.foreground }]}>
                {selected.emojiPlaceholder}
              </Text>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={[styles.sheetName, { color: colors.foreground }]}>
                {selected.name}
              </Text>
              <Text
                style={[styles.sheetCuisine, { color: colors.mutedForeground }]}
                numberOfLines={1}
              >
                {selected.cuisine} · {selected.area}
              </Text>
              <View style={styles.sheetMeta}>
                <View
                  style={[
                    styles.ratingPill,
                    { backgroundColor: colors.successMuted },
                  ]}
                >
                  <Feather name="star" size={11} color={colors.success} />
                  <Text
                    style={[styles.ratingText, { color: colors.success }]}
                  >
                    {selected.rating.toFixed(1)}
                  </Text>
                </View>
                <Text
                  style={[styles.metaText, { color: colors.mutedForeground }]}
                >
                  {selected.distanceKm} km away
                </Text>
                <Text
                  style={[styles.metaText, { color: colors.mutedForeground }]}
                >
                  · ₹{selected.pricePerMeal}/meal
                </Text>
              </View>
            </View>
          </View>

          <Pressable
            onPress={() => router.push(`/mess/${selected.id}`)}
            style={({ pressed }) => [
              styles.sheetCta,
              {
                backgroundColor: colors.primary,
                opacity: pressed ? 0.9 : 1,
              },
            ]}
          >
            <Text style={styles.sheetCtaText}>View details</Text>
            <Feather name="arrow-right" size={16} color="#fff" />
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  mapBg: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#EEF2F6",
    overflow: "hidden",
  },
  gridLine: {
    position: "absolute",
  },
  road: {
    position: "absolute",
    height: 8,
    width: "110%",
    left: "-5%",
    backgroundColor: "#fff",
    borderRadius: 4,
  },
  userPin: {
    position: "absolute",
    width: 22,
    height: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  userDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 3,
    borderColor: "#fff",
  },
  userPulse: {
    position: "absolute",
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    opacity: 0.3,
  },
  pin: {
    position: "absolute",
    alignItems: "center",
  },
  pinBubble: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    borderWidth: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 4,
    elevation: 3,
  },
  pinText: {
    color: "#fff",
    fontSize: 11,
    fontFamily: "Inter_700Bold",
  },
  pinTip: {
    width: 0,
    height: 0,
    borderLeftWidth: 5,
    borderRightWidth: 5,
    borderTopWidth: 6,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    marginTop: -1,
  },
  topBar: {
    position: "absolute",
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  searchPill: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 21,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  searchText: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
  floatingFilter: {
    position: "absolute",
    right: 20,
    bottom: 280,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  floatingFilterText: {
    color: "#fff",
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  filterBadge: {
    minWidth: 18,
    height: 18,
    paddingHorizontal: 5,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  filterBadgeText: {
    color: "#fff",
    fontSize: 10,
    fontFamily: "Inter_700Bold",
  },
  bottomSheet: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 12,
  },
  handle: {
    alignSelf: "center",
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#D4D4D8",
    marginBottom: 14,
  },
  sheetHeader: {
    flexDirection: "row",
    gap: 14,
    alignItems: "center",
  },
  sheetThumb: {
    width: 60,
    height: 60,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  sheetThumbText: {
    fontSize: 20,
    fontFamily: "Inter_700Bold",
    opacity: 0.5,
  },
  sheetName: {
    fontSize: 17,
    fontFamily: "Inter_700Bold",
  },
  sheetCuisine: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  sheetMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 6,
  },
  ratingPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
  },
  ratingText: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
  },
  metaText: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
  },
  sheetCta: {
    marginTop: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
  },
  sheetCtaText: {
    color: "#fff",
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
});
