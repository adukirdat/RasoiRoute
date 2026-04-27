import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

interface Props {
  label: string;
  score: number;
}

export default function ReviewTag({ label, score }: Props) {
  const colors = useColors();
  const isGood = score >= 85;
  const isMid = score >= 75 && score < 85;
  const tone = isGood
    ? colors.success
    : isMid
      ? colors.warning
      : colors.destructive;
  const bg = isGood
    ? colors.successMuted
    : isMid
      ? colors.warningMuted
      : "#FEE2E2";

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <Text style={[styles.label, { color: tone }]}>{label}</Text>
      <Text style={[styles.score, { color: tone }]}>{score}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  label: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  score: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    opacity: 0.8,
  },
});
