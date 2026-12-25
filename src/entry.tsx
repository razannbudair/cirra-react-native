import { FontAwesome } from "@expo/vector-icons";
import React, { useState } from "react";
import { FlatList, Pressable, View, Text, ScrollView } from "react-native";
import { Redirect, router } from "expo-router";
import {
  contacts,
  countries,
  threadPhoto,
  DEMO_CODE,
  person,
  useModel,
  type Contact,
  type Thread,
} from "./model";
import {
  Avatar,
  Body,
  Button,
  Card,
  Empty,
  Field,
  Header,
  Icon,
  IconButton,
  Page,
  Row,
  Txt,
  usePalette,
} from "./ui";

export function visit(t: Thread) {
  router.push({
    pathname:
      t.kind === "group"
        ? "/group"
        : t.kind === "channel"
          ? "/channel"
          : "/chat",
    params: { id: t.id },
  });
}
function useContact() {
  const { openContact } = useModel();
  return (id: string) => {
    openContact(id);
    router.push({ pathname: "/chat", params: { id } });
  };
}
export function ContactRow({
  contact,
  onPress,
  trailing,
}: {
  contact: Contact;
  onPress: () => void;
  trailing?: React.ReactNode;
}) {
  return (
    <Row
      title={contact.name}
      detail={contact.status}
      onPress={onPress}
      leading={
        <Avatar
          photo={contact.photo}
          name={contact.name}
          color={contact.color}
        />
      }
      trailing={trailing}
    />
  );
}
export function Welcome() {
  const p = usePalette();
  return (
    <Page>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          padding: 28,
        }}
      >
        <View style={{ alignItems: "center", gap: 14 }}>
          <View
            style={{
              width: 160,
              height: 160,
              borderRadius: 80,
              backgroundColor: p.tint,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <View
              style={{
                backgroundColor: "white",
                borderRadius: 60,
                width: 108,
                height: 108,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FontAwesome name="telegram" size={108} color="#229ED9" />
            </View>
          </View>
          <Txt role="hero">Cirra</Txt>
          <Text
            style={{
              color: p.muted,
              fontSize: 17,
              lineHeight: 25,
              textAlign: "center",
              maxWidth: 300,
            }}
          >
            Stay close to your people. Share messages, photos and plans in one
            place.
          </Text>
        </View>
        <View
          style={{
            marginTop: 44,
            gap: 18,
            alignSelf: "center",
            width: "100%",
            maxWidth: 370,
          }}
        >
          <Button
            label="Start Messaging"
            icon="arrow-forward"
            onPress={() => router.push("/phone")}
          />
          <Text style={{ textAlign: "center", color: p.muted, fontSize: 13 }}>
            Student demo inspired by Telegram for Android
          </Text>
        </View>
      </ScrollView>
    </Page>
  );
}
export function Phone() {
  const { phone, setPhone } = useModel();
  const [country, select] = useState(
    Math.max(
      0,
      countries.findIndex((c) => phone.startsWith(c.dial + " ")),
    ),
  );
  const [number, setNumber] = useState(phone.split(" ")[1] || "");
  const [show, setShow] = useState(false);
  const c = countries[country];
  return (
    <Page>
      <Header title="Phone number" />
      <Body>
        <Txt role="title">What’s your number?</Txt>
        <Txt>Select a country and enter a sample phone number.</Txt>
        <Card>
          <Row
            leading={<Txt>{c.flag}</Txt>}
            title={c.name}
            detail={c.dial}
            onPress={() => setShow(!show)}
            trailing={<Icon name={show ? "chevron-up" : "chevron-down"} />}
          />
          {show &&
            countries.map((item, i) => (
              <Row
                key={item.name}
                title={item.name}
                detail={item.dial}
                leading={<Txt>{item.flag}</Txt>}
                onPress={() => {
                  select(i);
                  setShow(false);
                }}
              />
            ))}
        </Card>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <Txt role="label">{c.dial}</Txt>
          <Field
            style={{ flex: 1 }}
            accessibilityLabel="Phone number"
            placeholder="79 123 4567"
            keyboardType="phone-pad"
            value={number}
            maxLength={14}
            onChangeText={(s) => setNumber(s.replace(/\D/g, ""))}
          />
        </View>
        <Button
          label="Continue"
          disabled={number.length < 7}
          onPress={() => {
            setPhone(c.dial + " " + number);
            router.push("/verify");
          }}
        />
      </Body>
    </Page>
  );
}
export function Verify() {
  const { phone, setSignedIn } = useModel(),
    p = usePalette();
  const [code, setCode] = useState("");
  if (!phone) return <Redirect href="/phone" />;
  function change(s: string) {
    const value = s.replace(/\D/g, "").slice(0, 6);
    setCode(value);
    if (value === DEMO_CODE) {
      setSignedIn(true);
      router.dismissAll();
      router.replace("/chats");
    }
  }
  return (
    <Page>
      <Header title="Verification code" />
      <Body>
        <Txt role="title">Enter the demo code</Txt>
        <Txt>Confirm {phone}</Txt>
        <View style={{ position: "relative", flexDirection: "row", gap: 6 }}>
          {Array.from({ length: 6 }, (_, i) => (
            <View
              key={i}
              style={{
                flex: 1,
                minHeight: 48,
                borderRadius: 12,
                borderWidth: 1,
                borderColor: i === code.length ? p.accent : p.line,
                backgroundColor: p.card,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Txt role="title">{code[i] || "·"}</Txt>
            </View>
          ))}
          <Field
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              opacity: 0.01,
            }}
            autoFocus
            accessibilityLabel="Verification code"
            placeholder="Type six digits here"
            value={code}
            maxLength={6}
            keyboardType="number-pad"
            onChangeText={change}
          />
        </View>
        {code.length === 6 && code !== DEMO_CODE && (
          <Txt color={p.accent}>That code didn’t match. Try again.</Txt>
        )}
        <Txt role="small">Demo code: {DEMO_CODE}</Txt>
        <Button
          secondary
          label="Edit number"
          onPress={() =>
            router.canGoBack() ? router.back() : router.replace("/phone")
          }
        />
      </Body>
    </Page>
  );
}
export function Chats() {
  const { threads, signedIn, markRead } = useModel(),
    p = usePalette();
  if (!signedIn) return <Redirect href="/" />;
  const sorted = [...threads].sort(
    (a, b) => Number(!!b.pinned) - Number(!!a.pinned),
  );
  return (
    <Page>
      <Header
        title="Chats"
        subtitle={`Cirra  ·  ${threads.length} conversations`}
        back={false}
        right={
          <IconButton
            name="search-outline"
            label="Search"
            onPress={() => router.push("/search")}
          />
        }
      />
      <FlatList
        data={sorted}
        keyExtractor={(t) => t.id}
        contentContainerStyle={{ backgroundColor: p.card, paddingBottom: 6 }}
        renderItem={({ item: t }) => (
          <Row
            title={t.name}
            detail={
              t.messages.at(-1)?.text ||
              (t.kind === "channel"
                ? t.description || "New channel"
                : "Start the conversation")
            }
            onPress={() => {
              markRead(t.id);
              visit(t);
            }}
            leading={
              <View>
                <Avatar name={t.name} photo={threadPhoto(t.id)} size={50} />
                {t.kind !== "private" && (
                  <View
                    style={{
                      position: "absolute",
                      right: -2,
                      bottom: -2,
                      backgroundColor: p.button,
                      padding: 3,
                      borderWidth: 2,
                      borderColor: p.card,
                      borderRadius: 14,
                    }}
                  >
                    <Icon
                      name={t.kind === "group" ? "people" : "megaphone"}
                      size={12}
                      color="#fff"
                    />
                  </View>
                )}
              </View>
            }
            trailing={
              <View style={{ alignItems: "flex-end", gap: 4 }}>
                <Txt role="small">{t.time}</Txt>
                <View
                  style={{ flexDirection: "row", alignItems: "center", gap: 5 }}
                >
                  {t.pinned && <Icon name="pin" size={14} />}
                  {t.muted && (
                    <Icon name="notifications-off-outline" size={14} />
                  )}
                  {!!t.unread && (
                    <View
                      style={{
                        backgroundColor: p.button,
                        borderRadius: 10,
                        paddingHorizontal: 6,
                      }}
                    >
                      <Txt role="small" color="#fff">
                        {t.unread}
                      </Txt>
                    </View>
                  )}
                </View>
              </View>
            }
          />
        )}
      />
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-around",
          alignItems: "center",
          padding: 8,
          backgroundColor: p.card,
          borderTopWidth: 1,
          borderColor: p.line,
        }}
      >
        <IconButton
          name="people-outline"
          label="Contacts"
          onPress={() => router.push("/contacts")}
        />
        <Button
          label="Compose"
          icon="create-outline"
          onPress={() => router.push("/compose")}
        />
        <IconButton
          name="settings-outline"
          label="Settings"
          onPress={() => router.push("/settings")}
        />
      </View>
    </Page>
  );
}
export function Search() {
  const [query, setQuery] = useState("");
  const { threads } = useModel();
  const q = query.trim().toLowerCase();
  const chats = q
    ? threads.filter((t) => t.name.toLowerCase().includes(q))
    : [];
  const messages = q
    ? threads.flatMap((t) =>
        t.messages
          .filter((m) => m.text.toLowerCase().includes(q))
          .map((m) => ({ m, t })),
      )
    : [];
  return (
    <Page>
      <Header title="Search" />
      <Body>
        <Field
          accessibilityLabel="Search chats and messages"
          placeholder="Search chats and messages"
          value={query}
          onChangeText={setQuery}
        />
        {!q ? (
          <Empty
            title="Find a conversation"
            detail="Try searching for trail or Studio."
          />
        ) : (
          <>
            <Txt role="label">Chats</Txt>
            <Card>
              {chats.length ? (
                chats.map((t) => (
                  <Row
                    key={t.id}
                    title={t.name}
                    onPress={() => visit(t)}
                    leading={<Avatar name={t.name} photo={threadPhoto(t.id)} />}
                  />
                ))
              ) : (
                <Empty
                  title="No matching chats"
                  detail="Try a different name."
                />
              )}
            </Card>
            <Txt role="label">Messages</Txt>
            <Card>
              {messages.length ? (
                messages.map(({ m, t }) => (
                  <Row
                    key={m.id}
                    title={t.name}
                    detail={m.text}
                    onPress={() => visit(t)}
                  />
                ))
              ) : (
                <Empty
                  title="No matching messages"
                  detail="Try another word."
                />
              )}
            </Card>
          </>
        )}
      </Body>
    </Page>
  );
}
const sortedContacts = [...contacts].sort((a, b) =>
  a.name.localeCompare(b.name),
);
export function Contacts() {
  const open = useContact();
  return (
    <Page>
      <Header title="Contacts" />
      <Body>
        {sortedContacts.map((c) => (
          <View key={c.id} style={{ gap: 6 }}>
            <Txt role="small">{c.name[0]}</Txt>
            <Card>
              <ContactRow contact={c} onPress={() => open(c.id)} />
            </Card>
          </View>
        ))}
      </Body>
    </Page>
  );
}
export function Compose() {
  const open = useContact();
  return (
    <Page>
      <Header title="New message" />
      <Body>
        <Card>
          <Row
            title="New Group"
            detail="Start a group conversation"
            leading={<Icon name="people-outline" />}
            onPress={() => router.push("/members")}
          />
          <Row
            title="New Channel"
            detail="Share updates with subscribers"
            leading={<Icon name="megaphone-outline" />}
            onPress={() => router.push("/new-channel")}
          />
        </Card>
        <Txt role="label">Your contacts</Txt>
        <Card>
          {sortedContacts.map((c) => (
            <ContactRow key={c.id} contact={c} onPress={() => open(c.id)} />
          ))}
        </Card>
      </Body>
    </Page>
  );
}
