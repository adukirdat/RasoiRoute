import { Feather } from "@expo/vector-icons";
import { Stack, router, useLocalSearchParams } from "expo-router";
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

import ReviewTag from "@/components/ReviewTag";
import { MESS_LIST } from "@/constants/messData";
import { useColors } from "@/hooks/useColors";

export default function MessDetailScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const mess = MESS_LIST.find((m) => m.id === id) ?? MESS_LIST[0]!;
  const [plan, setPlan] = useState<"monthly" | "weekly">("monthly");

  const availabilityColor =
    mess.availability === "Available"
      ? colors.success
      : mess.availability === "Busy"
        ? colors.warning
        : colors.destructive;
  const availabilityBg =
    mess.availability === "Available"
      ? colors.successMuted
      : mess.availability === "Busy"
        ? colors.warningMuted
        : "#FEE2E2";

  const webBottomInset = Platform.OS === "web" ? 140 : 130;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ headerShown: false }} />

      <ScrollView
        contentContainerStyle={{ paddingBottom: webBottomInset }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero image */}
        <View
          style={[
            styles.hero,
            {
              backgroundColor: mess.imageColor,
              paddingTop: insets.top + (Platform.OS === "web" ? 67 : 0),
            },
          ]}
        >
          <View style={styles.heroTopBar}>
            <Pressable
              onPress={() => router.back()}
              style={[styles.heroIconBtn, { backgroundColor: "#fff" }]}
            >
              <Feather
                name="chevron-left"
                size={20}
                color={colors.foreground}
              />
            </Pressable>
            <View style={{ flexDirection: "row", gap: 10 }}>
              <Pressable
                style={[styles.heroIconBtn, { backgroundColor: "#fff" }]}
              >
                <Feather name="share-2" size={18} color={colors.foreground} />
              </Pressable>
              <Pressable
                style={[styles.heroIconBtn, { backgroundColor: "#fff" }]}
              >
                <Feather name="heart" size={18} color={colors.foreground} />
              </Pressable>
            </View>
          </View>

          <View style={styles.heroPlaceholder}>
            <Text
              style={[styles.heroPlaceholderText, { color: colors.foreground }]}
            >
              {mess.emojiPlaceholder}
            </Text>
          </View>
        </View>

        {/* Title block */}
        <View style={styles.titleBlock}>
          <View style={styles.titleRow}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.name, { color: colors.foreground }]}>
                {mess.name}
              </Text>
              <Text
                style={[styles.cuisine, { color: colors.mutedForeground }]}
              >
                {mess.cuisine} · {mess.area}
              </Text>
            </View>
            <View
              style={[
                styles.ratingBox,
                { backgroundColor: colors.successMuted },
              ]}
            >
              <View style={styles.ratingTopRow}>
                <Feather name="star" size={12} color={colors.success} />
                <Text style={[styles.ratingNum, { color: colors.success }]}>
                  {mess.rating.toFixed(1)}
                </Text>
              </View>
              <Text
                style={[styles.ratingCount, { color: colors.success }]}
              >
                {mess.reviewCount} reviews
              </Text>
            </View>
          </View>

          <View style={styles.metaPills}>
            <View
              style={[styles.pill, { backgroundColor: availabilityBg }]}
            >
              <View
                style={[
                  styles.pillDot,
                  { backgroundColor: availabilityColor },
                ]}
              />
              <Text style={[styles.pillText, { color: availabilityColor }]}>
                {mess.availability}
              </Text>
            </View>
            <View style={[styles.pill, { backgroundColor: colors.muted }]}>
              <Feather
                name="map-pin"
                size={11}
                color={colors.mutedForeground}
              />
              <Text
                style={[styles.pillText, { color: colors.mutedForeground }]}
              >
                {mess.distanceKm} km
              </Text>
            </View>
            <View style={[styles.pill, { backgroundColor: colors.muted }]}>
              <Feather
                name="clock"
                size={11}
                color={colors.mutedForeground}
              />
              <Text
                style={[styles.pillText, { color: colors.mutedForeground }]}
              >
                Lunch + Dinner
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.priceCard,
              {
                backgroundColor: colors.secondary,
                borderColor: colors.border,
              },
            ]}
          >
            <View>
              <Text
                style={[styles.priceLabel, { color: colors.mutedForeground }]}
              >
                Price per meal
              </Text>
              <Text style={[styles.priceValue, { color: colors.foreground }]}>
                ₹{mess.pricePerMeal}
              </Text>
            </View>
            <View style={styles.priceDivider} />
            <View>
              <Text
                style={[styles.priceLabel, { color: colors.mutedForeground }]}
              >
                Monthly
              </Text>
              <Text style={[styles.priceValue, { color: colors.foreground }]}>
                ₹{mess.monthlyPrice.toLocaleString()}
              </Text>
            </View>
            <View style={styles.priceDivider} />
            <View>
              <Text
                style={[styles.priceLabel, { color: colors.mutedForeground }]}
              >
                Weekly
              </Text>
              <Text style={[styles.priceValue, { color: colors.foreground }]}>
                ₹{mess.weeklyPrice}
              </Text>
            </View>
          </View>
        </View>

        {/* Weekly Menu */}
        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
              Weekly Menu
            </Text>
            <Pressable>
              <Text
                style={[styles.sectionAction, { color: colors.primary }]}
              >
                Full menu
              </Text>
            </Pressable>
          </View>

          <View
            style={[
              styles.menuCard,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            {mess.weeklyMenu.map((d, i) => (
              <View key={d.day}>
                <View style={styles.menuRow}>
                  <View
                    style={[
                      styles.dayBadge,
                      { backgroundColor: colors.secondary },
                    ]}
                  >
                    <Text
                      style={[styles.dayText, { color: colors.primary }]}
                    >
                      {d.day}
                    </Text>
                  </View>
                  <Text
                    style={[styles.menuItems, { color: colors.foreground }]}
                  >
                    {d.items}
                  </Text>
                </View>
                {i < mess.weeklyMenu.length - 1 && (
                  <View
                    style={[
                      styles.menuDivider,
                      { backgroundColor: colors.border },
                    ]}
                  />
                )}
              </View>
            ))}
          </View>
        </View>

        {/* Reviews */}
        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
              What students say
            </Text>
          </View>
          <Text
            style={[styles.sectionSub, { color: colors.mutedForeground }]}
          >
            Based on {mess.reviewCount} verified reviews
          </Text>

          <View style={styles.reviewTags}>
            {mess.reviewTags.map((t) => (
              <ReviewTag key={t.label} label={t.label} score={t.score} />
            ))}
          </View>

          <View
            style={[
              styles.reviewCard,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <View style={styles.reviewHead}>
              <View
                style={[
                  styles.avatar,
                  { backgroundColor: colors.secondary },
                ]}
              >
                <Text style={[styles.avatarText, { color: colors.primary }]}>
                  R
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text
                  style={[styles.reviewerName, { color: colors.foreground }]}
                >
                  Rahul S.
                </Text>
                <Text
                  style={[
                    styles.reviewerMeta,
                    { color: colors.mutedForeground },
                  ]}
                >
                  Engineering student · 2 months
                </Text>
              </View>
              <View style={styles.reviewRating}>
                <Feather name="star" size={12} color={colors.warning} />
                <Text
                  style={[styles.reviewRatingText, { color: colors.foreground }]}
                >
                  4.8
                </Text>
              </View>
            </View>
            <Text
              style={[styles.reviewText, { color: colors.foreground }]}
            >
              "Quantity is generous, taste is just like home. The roti is
              always fresh and warm. Best part is they remember regulars and
              even adjust spice levels."
            </Text>
          </View>
        </View>

        {/* Plan selector */}
        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
              Subscription Plans
            </Text>
          </View>

          <View style={styles.planRow}>
            <Pressable
              onPress={() => setPlan("monthly")}
              style={({ pressed }) => [
                styles.planCard,
                {
                  backgroundColor:
                    plan === "monthly" ? colors.primary : colors.card,
                  borderColor:
                    plan === "monthly" ? colors.primary : colors.border,
                  opacity: pressed ? 0.95 : 1,
                },
              ]}
            >
              <Text
                style={[
                  styles.planLabel,
                  {
                    color:
                      plan === "monthly" ? "#fff" : colors.mutedForeground,
                  },
                ]}
              >
                MONTHLY
              </Text>
              <Text
                style={[
                  styles.planPrice,
                  {
                    color: plan === "monthly" ? "#fff" : colors.foreground,
                  },
                ]}
              >
                ₹{mess.monthlyPrice.toLocaleString()}
              </Text>
              <Text
                style={[
                  styles.planSub,
                  {
                    color:
                      plan === "monthly"
                        ? "rgba(255,255,255,0.85)"
                        : colors.mutedForeground,
                  },
                ]}
              >
                ~₹{Math.round(mess.monthlyPrice / 60)}/meal · Save 18%
              </Text>
            </Pressable>

            <Pressable
              onPress={() => setPlan("weekly")}
              style={({ pressed }) => [
                styles.planCard,
                {
                  backgroundColor:
                    plan === "weekly" ? colors.primary : colors.card,
                  borderColor:
                    plan === "weekly" ? colors.primary : colors.border,
                  opacity: pressed ? 0.95 : 1,
                },
              ]}
            >
              <Text
                style={[
                  styles.planLabel,
                  {
                    color:
                      plan === "weekly" ? "#fff" : colors.mutedForeground,
                  },
                ]}
              >
                WEEKLY
              </Text>
              <Text
                style={[
                  styles.planPrice,
                  {
                    color: plan === "weekly" ? "#fff" : colors.foreground,
                  },
                ]}
              >
                ₹{mess.weeklyPrice}
              </Text>
              <Text
                style={[
                  styles.planSub,
                  {
                    color:
                      plan === "weekly"
                        ? "rgba(255,255,255,0.85)"
                        : colors.mutedForeground,
                  },
                ]}
              >
                ~₹{Math.round(mess.weeklyPrice / 14)}/meal · Try first
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View
        style={[
          styles.bottomCta,
          {
            backgroundColor: colors.background,
            borderTopColor: colors.border,
            paddingBottom: 16 + (Platform.OS === "web" ? 34 : insets.bottom),
          },
        ]}
      >
        <View style={{ flex: 1 }}>
          <Text
            style={[styles.ctaSubLabel, { color: colors.mutedForeground }]}
          >
            {plan === "monthly" ? "Monthly plan" : "Weekly plan"}
          </Text>
          <Text style={[styles.ctaPrice, { color: colors.foreground }]}>
            ₹
            {plan === "monthly"
              ? mess.monthlyPrice.toLocaleString()
              : mess.weeklyPrice}
          </Text>
        </View>
        <Pressable
          style={({ pressed }) => [
            styles.ctaBtn,
            {
              backgroundColor: colors.primary,
              opacity: pressed ? 0.9 : 1,
            },
          ]}
        >
          <Text style={styles.ctaBtnText}>Subscribe</Text>
          <Feather name="arrow-right" size={16} color="#fff" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  hero: {
    height: 300,
    paddingHorizontal: 16,
    position: "relative",
  },
  heroTopBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 8,
  },
  heroIconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  heroPlaceholder: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  heroPlaceholderText: {
    fontSize: 80,
    fontFamily: "Inter_700Bold",
    opacity: 0.4,
  },
  titleBlock: {
    paddingHorizontal: 20,
    paddingTop: 20,
    gap: 14,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  name: {
    fontSize: 24,
    fontFamily: "Inter_700Bold",
    marginBottom: 4,
  },
  cuisine: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
  },
  ratingBox: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: "center",
  },
  ratingTopRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  ratingNum: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
  },
  ratingCount: {
    fontSize: 10,
    fontFamily: "Inter_500Medium",
    marginTop: 2,
  },
  metaPills: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  pillDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  pillText: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
  },
  priceCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginTop: 4,
  },
  priceDivider: {
    width: 1,
    height: 32,
    backgroundColor: "#FFD0A6",
  },
  priceLabel: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
  },
  priceValue: {
    fontSize: 17,
    fontFamily: "Inter_700Bold",
    marginTop: 2,
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 28,
    gap: 12,
  },
  sectionHead: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
  },
  sectionSub: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    marginTop: -8,
  },
  sectionAction: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  menuCard: {
    borderRadius: 16,
    borderWidth: 1,
    paddingVertical: 4,
  },
  menuRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 12,
  },
  dayBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
    minWidth: 44,
    alignItems: "center",
  },
  dayText: {
    fontSize: 11,
    fontFamily: "Inter_700Bold",
  },
  menuItems: {
    flex: 1,
    fontSize: 13,
    fontFamily: "Inter_500Medium",
    lineHeight: 18,
  },
  menuDivider: {
    height: 1,
    marginHorizontal: 14,
  },
  reviewTags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  reviewCard: {
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    gap: 10,
  },
  reviewHead: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
  },
  reviewerName: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  reviewerMeta: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  reviewRating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  reviewRatingText: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  reviewText: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    lineHeight: 19,
    fontStyle: "italic",
  },
  planRow: {
    flexDirection: "row",
    gap: 12,
  },
  planCard: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1.5,
    gap: 4,
  },
  planLabel: {
    fontSize: 10,
    fontFamily: "Inter_700Bold",
    letterSpacing: 1,
  },
  planPrice: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    marginTop: 2,
  },
  planSub: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    marginTop: 2,
  },
  bottomCta: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
    paddingTop: 14,
    borderTopWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  ctaSubLabel: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
  },
  ctaPrice: {
    fontSize: 20,
    fontFamily: "Inter_700Bold",
    marginTop: 2,
  },
  ctaBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 12,
  },
  ctaBtnText: {
    color: "#fff",
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
});
