import React from "react";
import { Pressable, View } from "react-native";
import { router } from "expo-router";
import { colors, useModel } from "./model";
import {
  Avatar,
  Body,
  Button,
  Card,
  Header,
  Icon,
  IconButton,
  MessageBubble,
  Page,
  Row,
  Txt,
  usePalette,
} from "./ui";
export function Settings() {
  const { phone } = useModel();
  return (
    <Page>
      <Header title="Settings" />
      <Body>
        <Avatar
          name="Maya Chen"
          size={82}
          photo={require("../assets/maya.png")}
        />
        <Txt role="hero">Maya Chen</Txt>
        <Txt>{phone || "+962 79 000 0000"}</Txt>
        <Txt role="small">@maya.chen</Txt>
        <Txt role="label">Account</Txt>
        <Card>
          <Row
            title="Profile"
            detail="Maya Chen"
            leading={<Icon name="person-outline" />}
          />
          <Row
            title="Phone"
            detail={phone || "Sample number"}
            leading={<Icon name="call-outline" />}
          />
        </Card>
        <Txt role="label">Preferences</Txt>
        <Card>
          <Row
            title="Chat Appearance"
            detail="Theme, accent and text size"
            leading={<Icon name="color-palette-outline" />}
            onPress={() => router.push("/appearance")}
          />
        </Card>
      </Body>
    </Page>
  );
}
export function Appearance() {
  const p = usePalette(),
    { dark, setDark, accent, setAccent, size, setSize } = useModel();
  return (
    <Page>
      <Header title="Chat Appearance" />
      <Body>
        <Txt role="label">Theme</Txt>
        <View style={{ flexDirection: "row", gap: 10 }}>
          <View style={{ flex: 1 }}>
            <Button
              label="Light"
              icon="sunny-outline"
              secondary={dark}
              onPress={() => setDark(false)}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Button
              label="Dark"
              icon="moon-outline"
              secondary={!dark}
              onPress={() => setDark(true)}
            />
          </View>
        </View>
        <Txt role="label">Accent color</Txt>
        <View style={{ flexDirection: "row", gap: 13 }}>
          {colors.map((color, i) => (
            <Pressable
              key={color}
              accessibilityRole="button"
              accessibilityLabel={["Blue", "Violet", "Jade", "Rose"][i]}
              accessibilityState={{ selected: accent === color }}
              onPress={() => setAccent(color)}
              style={{
                backgroundColor: color,
                width: 46,
                height: 46,
                borderRadius: 15,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              {accent === color && <Icon name="checkmark" color="#fff" />}
            </Pressable>
          ))}
        </View>
        <Txt role="label">Message text size</Txt>
        <Card>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              paddingHorizontal: 8,
            }}
          >
            <IconButton
              name="remove"
              label="Decrease text size"
              onPress={() => setSize(Math.max(12, size - 1))}
            />
            <Txt>{size} pt</Txt>
            <IconButton
              name="add"
              label="Increase text size"
              onPress={() => setSize(Math.min(24, size + 1))}
            />
          </View>
        </Card>
        <Txt role="label">Live preview</Txt>
        <View
          style={{
            backgroundColor: p.chat,
            borderWidth: 1,
            borderColor: p.line,
            borderRadius: 20,
            padding: 14,
            gap: 10,
          }}
        >
          <MessageBubble
            message={{
              id: "preview-in",
              from: "lina",
              text: "Ready for our studio session?",
              time: "10:20",
            }}
          />
          <MessageBubble
            message={{
              id: "preview-out",
              from: "me",
              text: "Yes! See you in a bit.",
              time: "10:21",
            }}
          />
        </View>
      </Body>
    </Page>
  );
}
