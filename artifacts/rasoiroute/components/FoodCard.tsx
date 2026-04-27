import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from "react-native";

import { useColors } from "@/hooks/useColors";
import type { Mess } from "@/constants/messData";

type Variant = "horizontal" | "list";

interface Props {
  mess: Mess;
  variant?: Variant;
  style?: ViewStyle;
}

export default function FoodCard({ mess, variant = "list", style }: Props) {
  const colors = useColors();
  const isHorizontal = variant === "horizontal";

  const availabilityColor =
    mess.availability === "Available"
      ? colors.success
      : mess.availability === "Busy"
        ? colors.warning
        : colors.destructive;

  return (
    <Pressable
      onPress={() => router.push(`/mess/${mess.id}`)}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          width: isHorizontal ? 240 : "100%",
          opacity: pressed ? 0.9 : 1,
        },
        style,
      ]}
    >
      <View
        style={[
          styles.imagePlaceholder,
          {
            backgroundColor: mess.imageColor,
            height: isHorizontal ? 120 : 96,
          },
        ]}
      >
        <Text style={[styles.placeholderText, { color: colors.foreground }]}>
          {mess.emojiPlaceholder}
        </Text>
        <View
          style={[
            styles.badgeDot,
            { backgroundColor: availabilityColor },
          ]}
        />
      </View>

      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text
            style={[styles.name, { color: colors.foreground }]}
            numberOfLines={1}
          >
            {mess.name}
          </Text>
          <View
            style={[
              styles.ratingPill,
              { backgroundColor: colors.successMuted },
            ]}
          >
            <Feather name="star" size={11} color={colors.success} />
            <Text style={[styles.ratingText, { color: colors.success }]}>
              {mess.rating.toFixed(1)}
            </Text>
          </View>
        </View>

        <Text
          style={[styles.cuisine, { color: colors.mutedForeground }]}
          numberOfLines={1}
        >
          {mess.cuisine}
        </Text>

        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Feather name="map-pin" size={11} color={colors.mutedForeground} />
            <Text style={[styles.metaText, { color: colors.mutedForeground }]}>
              {mess.distanceKm} km
            </Text>
          </View>
          <View style={styles.dot} />
          <Text style={[styles.priceText, { color: colors.foreground }]}>
            ₹{mess.pricePerMeal}
            <Text style={[styles.perMeal, { color: colors.mutedForeground }]}>
              /meal
            </Text>
          </Text>
          <View style={styles.dot} />
          <View
            style={[
              styles.foodTypeChip,
              {
                backgroundColor:
                  mess.foodType === "Veg"
                    ? colors.successMuted
                    : colors.warningMuted,
              },
            ]}
          >
            <View
              style={[
                styles.foodTypeDot,
                {
                  backgroundColor:
                    mess.foodType === "Veg" ? colors.success : colors.warning,
                },
              ]}
            />
            <Text
              style={[
                styles.foodTypeText,
                {
                  color:
                    mess.foodType === "Veg" ? colors.success : colors.warning,
                },
              ]}
            >
              {mess.foodType}
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    borderWidth: 1,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  imagePlaceholder: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  placeholderText: {
    fontSize: 28,
    fontFamily: "Inter_700Bold",
    opacity: 0.45,
  },
  badgeDot: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: "#fff",
  },
  body: {
    padding: 12,
    gap: 4,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  name: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    flex: 1,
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
  cuisine: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 4,
    flexWrap: "wrap",
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  metaText: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: "#D4D4D4",
  },
  priceText: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
  perMeal: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
  },
  foodTypeChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  foodTypeDot: {
    width: 6,
    height: 6,
    borderRadius: 1,
  },
  foodTypeText: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
  },
});
