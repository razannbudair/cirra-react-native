import React, { type ReactNode } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { gallery, person, useModel, type Message } from "./model";
export type IconName = React.ComponentProps<typeof Ionicons>["name"];
export function usePalette() {
  const { dark, accent } = useModel();
  const active = dark
    ? {
        "#096CA8": "#77CFFF",
        "#644BC4": "#BCA7FF",
        "#187568": "#82D9C8",
        "#A04167": "#F6A7C6",
      }[accent] || accent
    : accent;
  return {
    bg: dark ? "#0B1623" : "#F1F5FA",
    card: dark ? "#152537" : "#FFFFFF",
    text: dark ? "#F1F7FF" : "#11263C",
    muted: dark ? "#ACBFD2" : "#53687B",
    line: dark ? "#2A4054" : "#DFE8EF",
    tint: active + (dark ? "29" : "18"),
    accent: active,
    button: accent,
    chat: dark ? "#0E1D2C" : "#E5EFF6",
  };
}
export function Txt({
  children,
  role = "body",
  color,
}: {
  children: ReactNode;
  role?: "body" | "small" | "title" | "hero" | "label";
  color?: string;
}) {
  const p = usePalette();
  return (
    <Text
      style={[
        style[role],
        { color: color || (role === "small" ? p.muted : p.text) },
      ]}
    >
      {children}
    </Text>
  );
}
export function Icon({
  name,
  size = 22,
  color,
}: {
  name: IconName;
  size?: number;
  color?: string;
}) {
  const p = usePalette();
  return <Ionicons name={name} size={size} color={color || p.accent} />;
}
export function IconButton({
  name,
  label,
  onPress,
}: {
  name: IconName;
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [
        style.iconButton,
        { opacity: pressed ? 0.56 : 1 },
      ]}
    >
      <Icon name={name} />
    </Pressable>
  );
}
export function Page({
  children,
  fill = false,
}: {
  children: ReactNode;
  fill?: boolean;
}) {
  const p = usePalette();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: p.bg }}>
      <View
        style={{
          flex: 1,
          width: "100%",
          maxWidth: 720,
          alignSelf: "center",
          backgroundColor: fill ? p.chat : p.bg,
        }}
      >
        {children}
      </View>
    </SafeAreaView>
  );
}
export function Body({ children }: { children: ReactNode }) {
  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={style.bodyArea}
    >
      {children}
    </ScrollView>
  );
}
export function Header({
  title,
  subtitle,
  back = true,
  onTitle,
  right,
  portrait,
}: {
  title: string;
  subtitle?: string;
  back?: boolean;
  onTitle?: () => void;
  right?: ReactNode;
  portrait?: ReactNode;
}) {
  const p = usePalette();
  return (
    <View
      style={[style.header, { backgroundColor: p.card, borderColor: p.line }]}
    >
      {back && (
        <IconButton
          name="arrow-back"
          label="Back"
          onPress={() =>
            router.canGoBack() ? router.back() : router.replace("/chats")
          }
        />
      )}
      {portrait}
      <Pressable
        disabled={!onTitle}
        accessibilityRole={onTitle ? "button" : undefined}
        onPress={onTitle}
        style={{ flex: 1, minWidth: 0 }}
      >
        <Txt role="title">{title}</Txt>
        {subtitle && <Txt role="small">{subtitle}</Txt>}
      </Pressable>
      {right}
    </View>
  );
}
export function Button({
  label,
  onPress,
  disabled = false,
  secondary = false,
  icon,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  secondary?: boolean;
  icon?: IconName;
}) {
  const p = usePalette(),
    color = secondary ? p.accent : "#fff";
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        style.button,
        {
          backgroundColor: secondary ? p.tint : p.button,
          opacity: disabled ? 0.42 : pressed ? 0.78 : 1,
        },
      ]}
    >
      {icon && <Icon name={icon} size={19} color={color} />}
      <Txt role="label" color={color}>
        {label}
      </Txt>
    </Pressable>
  );
}
export function Field(props: TextInputProps) {
  const p = usePalette();
  return (
    <TextInput
      placeholderTextColor={p.muted}
      selectionColor={p.accent}
      {...props}
      style={[
        style.field,
        { color: p.text, backgroundColor: p.card, borderColor: p.line },
        props.style,
      ]}
    />
  );
}
export function Card({ children }: { children: ReactNode }) {
  const p = usePalette();
  return (
    <View
      style={[style.card, { backgroundColor: p.card, borderColor: p.line }]}
    >
      {children}
    </View>
  );
}
export function Avatar({
  name,
  color,
  size = 46,
  photo,
}: {
  name: string;
  color?: string;
  size?: number;
  photo?: number;
}) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((v) => v[0])
    .join("")
    .toUpperCase();
  return photo !== undefined ? (
    <Image
      accessibilityLabel={name}
      source={photo}
      style={{ width: size, height: size, borderRadius: size / 2 }}
    />
  ) : (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: color || "#387DA9",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text
        style={{ color: "white", fontSize: size * 0.34, fontWeight: "800" }}
      >
        {initials || "C"}
      </Text>
    </View>
  );
}
export function Row({
  title,
  detail,
  onPress,
  leading,
  trailing,
}: {
  title: string;
  detail?: string;
  onPress?: () => void;
  leading?: ReactNode;
  trailing?: ReactNode;
}) {
  const p = usePalette();
  const content = (
    <>
      {leading}
      <View style={{ flex: 1, minWidth: 0 }}>
        <Txt role="label">{title}</Txt>
        {detail && (
          <Text numberOfLines={1} style={[style.small, { color: p.muted }]}>
            {detail}
          </Text>
        )}
      </View>
      {trailing || (onPress && <Icon name="chevron-forward" size={16} />)}
    </>
  );
  if (!onPress) {
    return (
      <View
        style={[style.row, { backgroundColor: p.card, borderColor: p.line }]}
      >
        {content}
      </View>
    );
  }
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        style.row,
        { backgroundColor: pressed ? p.tint : p.card, borderColor: p.line },
      ]}
    >
      {content}
    </Pressable>
  );
}
export function Empty({ title, detail }: { title: string; detail: string }) {
  const p = usePalette();
  return (
    <View style={{ alignItems: "center", padding: 30, gap: 9 }}>
      <View style={{ padding: 14, borderRadius: 18, backgroundColor: p.tint }}>
        <Icon name="sparkles-outline" />
      </View>
      <Txt role="label">{title}</Txt>
      <Text style={{ color: p.muted, textAlign: "center" }}>{detail}</Text>
    </View>
  );
}
export function MessageBubble({
  message,
  group = false,
}: {
  message: Message;
  group?: boolean;
}) {
  const p = usePalette(),
    { size, dark } = useModel(),
    mine = message.from === "me";
  const sender = person(message.from);
  return (
    <View
      style={[
        style.bubble,
        {
          alignSelf: mine ? "flex-end" : "flex-start",
          backgroundColor: mine ? p.tint : p.card,
          borderColor: mine ? p.tint : p.line,
          borderBottomRightRadius: mine ? 4 : 18,
          borderBottomLeftRadius: mine ? 18 : 4,
        },
      ]}
    >
      {group && !mine && (
        <Txt
          role="small"
          color={
            dark
              ? {
                  amina: "#FFB6A3",
                  omar: "#82D9C8",
                  lina: "#CEBCFF",
                  sami: "#92CDF6",
                }[message.from] || p.accent
              : sender?.color || p.accent
          }
        >
          {sender?.name || "Guest"}
        </Txt>
      )}
      <Text style={{ color: p.text, fontSize: size, lineHeight: size + 6 }}>
        {message.text}
      </Text>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "flex-end",
          gap: 5,
        }}
      >
        <Txt role="small">{message.time}</Txt>
        {mine && <Icon name="checkmark-done" size={15} />}
      </View>
    </View>
  );
}
export function Photo({
  index,
  height = 150,
  full = false,
}: {
  index: number;
  height?: number;
  full?: boolean;
}) {
  const asset = gallery[index];
  return (
    <Image
      accessibilityLabel={asset.title}
      source={asset.image}
      style={{ width: "100%", height, borderRadius: 16 }}
      resizeMode={full ? "contain" : "cover"}
    />
  );
}
export const style = StyleSheet.create({
  bodyArea: { padding: 20, gap: 14, paddingBottom: 36 },
  header: {
    minHeight: 60,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
  },
  iconButton: {
    width: 44,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 14,
  },
  body: { fontSize: 15, lineHeight: 22 },
  small: { fontSize: 13, lineHeight: 19 },
  label: { fontSize: 15, fontWeight: "700", lineHeight: 22 },
  title: { fontSize: 20, fontWeight: "700", lineHeight: 27 },
  hero: {
    fontSize: 30,
    fontWeight: "700",
    letterSpacing: -0.8,
    lineHeight: 42,
  },
  button: {
    minHeight: 49,
    borderRadius: 24,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
  field: {
    minHeight: 50,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
  },
  card: { borderRadius: 19, borderWidth: 1, overflow: "hidden" },
  row: {
    minHeight: 70,
    paddingHorizontal: 14,
    paddingVertical: 9,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  bubble: {
    borderWidth: 1,
    borderRadius: 18,
    maxWidth: "86%",
    paddingHorizontal: 13,
    paddingVertical: 8,
    gap: 2,
  },
});
