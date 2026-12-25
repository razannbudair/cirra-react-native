import React, { useEffect, useRef, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Switch,
  View,
  useWindowDimensions,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { gallery, threadPhoto, person, useModel, useThread } from "./model";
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
  MessageBubble,
  Page,
  Photo,
  Row,
  Txt,
  usePalette,
} from "./ui";

export function useId() {
  return useLocalSearchParams<{ id?: string }>().id || "";
}
export function Missing() {
  return (
    <Page>
      <Header title="Unavailable" />
      <Body>
        <Empty
          title="Conversation unavailable"
          detail="Return to your chats to pick a conversation."
        />
        <Button label="Open chats" onPress={() => router.replace("/chats")} />
      </Body>
    </Page>
  );
}
function Conversation({ group = false }: { group?: boolean }) {
  const id = useId(),
    t = useThread(id),
    { send, markRead } = useModel(),
    p = usePalette();
  const [draft, setDraft] = useState("");
  const list = useRef<FlatList>(null);
  useEffect(() => {
    if (t?.unread) markRead(id);
  }, [id, t?.unread, markRead]);
  if (!t || t.kind !== (group ? "group" : "private")) return <Missing />;
  const submit = () => {
    if (draft.trim()) {
      send(id, draft);
      setDraft("");
    }
  };
  return (
    <Page fill>
      <Header
        title={t.name}
        portrait={<Avatar name={t.name} photo={threadPhoto(id)} size={38} />}
        subtitle={
          group ? `${t.members.length + 1} members` : person(id)?.status
        }
        onTitle={() =>
          router.push({
            pathname: group ? "/group-info" : "/profile",
            params: { id },
          })
        }
        right={
          <IconButton
            name="information-circle-outline"
            label="Conversation information"
            onPress={() =>
              router.push({
                pathname: group ? "/group-info" : "/profile",
                params: { id },
              })
            }
          />
        }
      />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <FlatList
          ref={list}
          data={t.messages}
          keyExtractor={(m) => m.id}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ padding: 16, gap: 10, flexGrow: 1 }}
          onContentSizeChange={() =>
            list.current?.scrollToEnd({ animated: false })
          }
          ListHeaderComponent={
            <View
              style={{
                alignSelf: "center",
                backgroundColor: p.card,
                borderRadius: 12,
                paddingHorizontal: 12,
                paddingVertical: 4,
              }}
            >
              <Txt role="small">Today</Txt>
            </View>
          }
          ListEmptyComponent={
            <Empty
              title="Start the conversation"
              detail="Send the first message below."
            />
          }
          renderItem={({ item }) => (
            <MessageBubble message={item} group={group} />
          )}
        />
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
            padding: 10,
            backgroundColor: p.card,
            borderTopWidth: 1,
            borderColor: p.line,
          }}
        >
          <Field
            style={{ flex: 1 }}
            accessibilityLabel="Message"
            placeholder="Write a message"
            value={draft}
            onChangeText={setDraft}
            onSubmitEditing={submit}
          />
          <IconButton name="send" label="Send message" onPress={submit} />
        </View>
      </KeyboardAvoidingView>
    </Page>
  );
}
export const Chat = () => <Conversation />;
export const Group = () => <Conversation group />;
export function Profile() {
  const id = useId(),
    t = useThread(id),
    c = person(id),
    { toggleMute } = useModel();
  if (!t || !c) return <Missing />;
  return (
    <Page>
      <Header title="Contact profile" />
      <Body>
        <Avatar name={c.name} color={c.color} size={86} photo={c.photo} />
        <Txt role="hero">{c.name}</Txt>
        <Txt>{c.status}</Txt>
        <Txt role="small">{c.handle}</Txt>
        <Button
          icon="chatbubble-outline"
          label="Message"
          onPress={() =>
            router.canGoBack()
              ? router.back()
              : router.replace({ pathname: "/chat", params: { id } })
          }
        />
        <Card>
          <Row
            title="Notifications"
            trailing={
              <Switch
                accessibilityLabel="Notifications"
                value={!t.muted}
                onValueChange={() => toggleMute(id)}
              />
            }
          />
          <Row
            title="Shared media"
            detail="Photos, files and links"
            onPress={() => router.push({ pathname: "/media", params: { id } })}
          />
        </Card>
      </Body>
    </Page>
  );
}
export function GroupInfo() {
  const id = useId(),
    t = useThread(id);
  if (!t || t.kind !== "group") return <Missing />;
  return (
    <Page>
      <Header title="Group information" />
      <Body>
        <Avatar name={t.name} photo={threadPhoto(id)} size={86} />
        <Txt role="hero">{t.name}</Txt>
        <Txt>{t.description}</Txt>
        <Card>
          <Row
            title="Shared media"
            onPress={() => router.push({ pathname: "/media", params: { id } })}
          />
        </Card>
        <Txt role="title">{t.members.length + 1} members</Txt>
        <Card>
          <Row
            title="You"
            detail={t.owner === "me" ? "Administrator" : "Member"}
            leading={<Avatar name="Maya Chen" />}
          />
          {t.members.map((member) => {
            const c = person(member);
            return (
              c && (
                <Row
                  key={member}
                  title={c.name}
                  detail={t.owner === member ? "Administrator" : c.status}
                  leading={
                    <Avatar photo={c.photo} name={c.name} color={c.color} />
                  }
                />
              )
            );
          })}
        </Card>
      </Body>
    </Page>
  );
}
type Collection = {
  photos: { index: number; sender: string }[];
  file: string;
  link: string;
  summary: string;
};

const collections: Record<string, Collection> = {
  studio: {
    photos: [
      { index: 1, sender: "omar" },
      { index: 2, sender: "amina" },
    ],
    file: "Studio brief",
    link: "Studio resources",
    summary: "Materials and references for the next session",
  },
  weekend: {
    photos: [
      { index: 2, sender: "sami" },
      { index: 0, sender: "omar" },
    ],
    file: "Weekend itinerary",
    link: "Coffee spots",
    summary: "A walking route through the old town",
  },
  lina: {
    photos: [
      { index: 0, sender: "lina" },
      { index: 1, sender: "me" },
      { index: 2, sender: "lina" },
    ],
    file: "Trail checklist",
    link: "Weekend route",
    summary: "Three scenic stops along the lakeside trail",
  },
  omar: {
    photos: [
      { index: 1, sender: "omar" },
      { index: 0, sender: "me" },
    ],
    file: "Presentation notes",
    link: "Design references",
    summary: "Layout ideas for our presentation",
  },
  amina: {
    photos: [
      { index: 0, sender: "amina" },
      { index: 2, sender: "me" },
    ],
    file: "Sketch studies",
    link: "Sketchbook",
    summary: "Light and shadow near the coast",
  },
  sami: {
    photos: [
      { index: 2, sender: "sami" },
      { index: 1, sender: "me" },
    ],
    file: "Hiking guide",
    link: "Valley walk",
    summary: "Viewpoints and rest stops",
  },
};

export function Media() {
  const p = usePalette();
  const id = useId(),
    t = useThread(id);
  const [tab, setTab] = useState("Media");
  const collection = collections[id];
  const images = collection?.photos.map((photo) => photo.index) || [];
  if (!t) return <Missing />;
  return (
    <Page>
      <Header title="Shared media" subtitle={t.name} />
      <Body>
        <View style={{ flexDirection: "row", gap: 6 }}>
          {["Media", "Files", "Links"].map((label) => (
            <View key={label} style={{ flex: 1 }}>
              <Button
                secondary={tab !== label}
                label={label}
                onPress={() => setTab(label)}
              />
            </View>
          ))}
        </View>
        {!images.length ? (
          <Empty
            title={`No shared ${tab.toLowerCase()}`}
            detail="Items from this conversation will appear here."
          />
        ) : tab === "Media" ? (
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            {images.map((index) => (
              <Pressable
                key={index}
                accessibilityRole="button"
                accessibilityLabel={gallery[index].title}
                onPress={() =>
                  router.push({
                    pathname: "/viewer",
                    params: { id, index: String(index) },
                  })
                }
                style={{ width: "47%" }}
              >
                <Photo index={index} height={120} />
              </Pressable>
            ))}
          </View>
        ) : (
          <Card>
            {tab === "Files" ? (
              <Row
                title={collection.file + ".pdf"}
                detail="PDF · 240 KB"
                leading={<Icon name="document-text-outline" />}
              />
            ) : (
              <View
                style={{
                  padding: 16,
                  gap: 6,
                  borderLeftWidth: 4,
                  borderColor: p.accent,
                }}
              >
                <Txt role="label">{collection.link}</Txt>
                <Txt>{collection.summary}</Txt>
                <Txt role="small">example.com/{id}</Txt>
              </View>
            )}
          </Card>
        )}
      </Body>
    </Page>
  );
}
export function Viewer() {
  const id = useId(),
    t = useThread(id),
    params = useLocalSearchParams<{ index?: string }>(),
    { height } = useWindowDimensions();
  const collection = collections[id];
  const images = collection?.photos.map((photo) => photo.index) || [];
  const [position, setPosition] = useState(
    Math.max(0, images.indexOf(Number(params.index))),
  );
  const sender = collection?.photos[position]?.sender;
  const index = images[position],
    asset = gallery[index];
  if (!t || !asset) return <Missing />;
  return (
    <Page fill>
      <Header
        title={asset.title}
        subtitle={`${position + 1} of ${images.length}`}
      />
      <Body>
        <Photo full index={index} height={Math.max(240, height * 0.6)} />
        <Txt role="label">
          {sender === "me" ? "You" : person(sender)?.name || t.name}
        </Txt>
        <Txt role="small">{asset.date}</Txt>
        <Txt>{asset.caption}</Txt>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Button
            secondary
            label="Previous"
            disabled={position === 0}
            onPress={() => setPosition(position - 1)}
          />
          <Button
            secondary
            label="Next"
            disabled={position >= images.length - 1}
            onPress={() => setPosition(position + 1)}
          />
        </View>
      </Body>
    </Page>
  );
}
