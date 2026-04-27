import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import CategoryButton from "@/components/CategoryButton";
import FoodCard from "@/components/FoodCard";
import { MESS_LIST } from "@/constants/messData";
import { useColors } from "@/hooks/useColors";

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState("");

  const topRated = [...MESS_LIST].sort((a, b) => b.rating - a.rating);
  const filtered = MESS_LIST.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase()),
  );

  const webTopInset = Platform.OS === "web" ? 67 : 0;
  const webBottomInset = Platform.OS === "web" ? 100 : 90;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingTop: insets.top + webTopInset + 8,
          paddingBottom: webBottomInset,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.locationLabel, { color: colors.mutedForeground }]}>
              DELIVER TO
            </Text>
            <View style={styles.locationRow}>
              <Feather name="map-pin" size={16} color={colors.primary} />
              <Text style={[styles.locationText, { color: colors.foreground }]}>
                Pune, Maharashtra
              </Text>
              <Feather
                name="chevron-down"
                size={16}
                color={colors.foreground}
              />
            </View>
          </View>

          <Pressable
            style={[styles.profileBtn, { backgroundColor: colors.secondary }]}
          >
            <Feather name="user" size={18} color={colors.primary} />
          </Pressable>
        </View>

        {/* Search */}
        <View style={styles.searchSection}>
          <View
            style={[
              styles.searchBar,
              {
                backgroundColor: colors.muted,
                borderColor: colors.border,
              },
            ]}
          >
            <Feather name="search" size={18} color={colors.mutedForeground} />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search mess or food"
              placeholderTextColor={colors.mutedForeground}
              style={[styles.searchInput, { color: colors.foreground }]}
            />
            <Pressable
              onPress={() => router.push("/filter")}
              style={({ pressed }) => [
                styles.filterBtn,
                {
                  backgroundColor: colors.primary,
                  opacity: pressed ? 0.9 : 1,
                },
              ]}
            >
              <Feather name="sliders" size={16} color="#fff" />
            </Pressable>
          </View>
        </View>

        {/* Categories */}
        <View style={styles.categoriesRow}>
          <CategoryButton
            label="Mess / Tiffin"
            icon="coffee"
            color={colors.primary}
            bgColor={colors.secondary}
          />
          <CategoryButton
            label="Daily Food"
            icon="package"
            color={colors.success}
            bgColor={colors.successMuted}
          />
          <CategoryButton
            label="AI Planner"
            icon="zap"
            color="#3B82F6"
            bgColor="#DBEAFE"
            onPress={() => router.push("/(tabs)/planner")}
          />
        </View>

        {/* Promo Banner */}
        <View
          style={[
            styles.banner,
            { backgroundColor: colors.primary },
          ]}
        >
          <View style={{ flex: 1 }}>
            <Text style={styles.bannerEyebrow}>Student Special</Text>
            <Text style={styles.bannerTitle}>Get 20% off your{"\n"}first month</Text>
            <View style={styles.bannerBtn}>
              <Text style={styles.bannerBtnText}>Claim now</Text>
              <Feather name="arrow-right" size={14} color={colors.primary} />
            </View>
          </View>
          <View style={styles.bannerEmoji}>
            <Text style={{ fontSize: 56 }}>🍱</Text>
          </View>
        </View>

        {/* Top Rated */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
              Top Rated Mess
            </Text>
            <Text
              style={[styles.sectionSub, { color: colors.mutedForeground }]}
            >
              Highest rated by students this week
            </Text>
          </View>
          <Pressable>
            <Text style={[styles.seeAll, { color: colors.primary }]}>See all</Text>
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        >
          {topRated.slice(0, 5).map((m) => (
            <FoodCard key={m.id} mess={m} variant="horizontal" />
          ))}
        </ScrollView>

        {/* Nearby */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
              Nearby for you
            </Text>
            <Text
              style={[styles.sectionSub, { color: colors.mutedForeground }]}
            >
              {filtered.length} mess within 3 km
            </Text>
          </View>
        </View>

        <View style={styles.verticalList}>
          {filtered.map((m) => (
            <FoodCard key={m.id} mess={m} />
          ))}
        </View>
      </ScrollView>

      {/* Floating Map button */}
      <Pressable
        onPress={() => router.push("/(tabs)/map")}
        style={({ pressed }) => [
          styles.floatingBtn,
          {
            backgroundColor: colors.foreground,
            bottom: (Platform.OS === "web" ? 100 : 100),
            opacity: pressed ? 0.9 : 1,
            transform: [{ scale: pressed ? 0.96 : 1 }],
          },
        ]}
      >
        <Feather name="map" size={16} color="#fff" />
        <Text style={styles.floatingBtnText}>Map</Text>
      </Pressable>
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
    paddingBottom: 16,
  },
  locationLabel: {
    fontSize: 10,
    fontFamily: "Inter_700Bold",
    letterSpacing: 1,
    marginBottom: 2,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  locationText: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
  profileBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  searchSection: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingLeft: 14,
    paddingRight: 6,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 1,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontFamily: "Inter_500Medium",
    paddingVertical: 8,
  },
  filterBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  categoriesRow: {
    flexDirection: "row",
    paddingHorizontal: 20,
    gap: 10,
    marginBottom: 20,
  },
  banner: {
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    overflow: "hidden",
  },
  bannerEyebrow: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 11,
    fontFamily: "Inter_700Bold",
    letterSpacing: 1,
    marginBottom: 4,
  },
  bannerTitle: {
    color: "#fff",
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    lineHeight: 28,
    marginBottom: 12,
  },
  bannerBtn: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
    gap: 6,
  },
  bannerBtnText: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
  bannerEmoji: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
  },
  sectionHeader: {
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 14,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
  },
  sectionSub: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  seeAll: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  horizontalList: {
    paddingHorizontal: 20,
    gap: 12,
  },
  verticalList: {
    paddingHorizontal: 20,
    gap: 12,
  },
  floatingBtn: {
    position: "absolute",
    right: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 999,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  floatingBtnText: {
    color: "#fff",
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
});
