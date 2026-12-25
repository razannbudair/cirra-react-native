import React, { useState } from "react";
import { Pressable, Switch, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { ContactRow } from "./entry";
import { Missing, useId } from "./conversations";
import {
  contacts,
  threadPhoto,
  type Message,
  person,
  useModel,
  useThread,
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
  Photo,
  Row,
  Txt,
  usePalette,
} from "./ui";

export function Members() {
  const [query, setQuery] = useState(""),
    [selected, setSelected] = useState<string[]>([]);
  const results = contacts.filter((c) =>
    c.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <Page>
      <Header title="Select members" subtitle={`${selected.length} selected`} />
      <Body>
        <Field
          accessibilityLabel="Search contacts"
          placeholder="Search contacts"
          value={query}
          onChangeText={setQuery}
        />
        <Card>
          {results.length ? (
            results.map((c) => (
              <ContactRow
                key={c.id}
                contact={c}
                onPress={() =>
                  setSelected((prev) =>
                    prev.includes(c.id)
                      ? prev.filter((id) => id !== c.id)
                      : [...prev, c.id],
                  )
                }
                trailing={
                  <Icon
                    name={
                      selected.includes(c.id) ? "checkbox" : "square-outline"
                    }
                  />
                }
              />
            ))
          ) : (
            <Empty title="No contacts found" detail="Try a different name." />
          )}
        </Card>
        <Button
          label="Next"
          disabled={!selected.length}
          onPress={() =>
            router.push({
              pathname: "/group-details",
              params: { members: selected.join(",") },
            })
          }
        />
      </Body>
    </Page>
  );
}
export function GroupDetails() {
  const { members } = useLocalSearchParams<{ members?: string }>();
  const ids = (members || "").split(",").filter((id) => person(id));
  const [name, setName] = useState("");
  const { create } = useModel();
  return (
    <Page>
      <Header title="Group details" />
      <Body>
        <Avatar name={name || "New group"} size={76} />
        <Field
          accessibilityLabel="Group name"
          placeholder="Group name"
          value={name}
          onChangeText={setName}
          maxLength={50}
        />
        <Txt role="label">{ids.length} selected</Txt>
        <Card>
          {ids.map((id) => (
            <Row
              key={id}
              title={person(id)!.name}
              leading={
                <Avatar
                  photo={person(id)!.photo}
                  name={person(id)!.name}
                  color={person(id)!.color}
                />
              }
            />
          ))}
        </Card>
        <Button
          label="Create"
          disabled={!name.trim() || !ids.length}
          onPress={() => {
            const id = create(
              "group",
              name.trim(),
              "A new conversation for your group.",
              ids,
            );
            router.dismissTo("/chats");
            router.push({ pathname: "/group", params: { id } });
          }}
        />
      </Body>
    </Page>
  );
}
function Post({ post, threadId }: { post: Message; threadId: string }) {
  const p = usePalette();
  const { reactTo } = useModel();
  const reaction = post.reaction;
  return (
    <Card>
      <View style={{ padding: 14, gap: 10 }}>
        <Txt>{post.text}</Txt>
        {post.image !== undefined && <Photo index={post.image} />}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 6,
          }}
        >
          <View style={{ flexDirection: "row", gap: 6 }}>
            {["♥", "✦"].map((symbol, i) => (
              <Pressable
                key={symbol}
                accessibilityRole="button"
                accessibilityLabel={i ? "Star reaction" : "Heart reaction"}
                accessibilityState={{ selected: reaction === symbol }}
                aria-pressed={reaction === symbol}
                onPress={() => reactTo(threadId, post.id, symbol)}
                style={{
                  backgroundColor: reaction === symbol ? p.tint : p.bg,
                  paddingHorizontal: 9,
                  paddingVertical: 7,
                  borderRadius: 12,
                }}
              >
                <Txt color={p.accent}>
                  {symbol}{" "}
                  {(threadId === "notes" ? 11 - i * 5 : 0) +
                    Number(reaction === symbol)}
                </Txt>
              </Pressable>
            ))}
          </View>
          <Txt role="small">
            {post.views} views · {post.time}
          </Txt>
        </View>
      </View>
    </Card>
  );
}
export function Channel() {
  const id = useId(),
    t = useThread(id);
  if (!t || t.kind !== "channel") return <Missing />;
  const info = () => router.push({ pathname: "/channel-info", params: { id } });
  return (
    <Page>
      <Header
        title={t.name}
        portrait={<Avatar name={t.name} photo={threadPhoto(id)} size={38} />}
        subtitle={`${t.subscribers || 0} subscribers`}
        onTitle={info}
        right={
          <IconButton
            name="information-circle-outline"
            label="Channel information"
            onPress={info}
          />
        }
      />
      <Body>
        <Txt role="small">Broadcast posts</Txt>
        {t.messages.map((post) => (
          <Post key={post.id} threadId={id} post={post} />
        ))}
      </Body>
    </Page>
  );
}
export function ChannelInfo() {
  const id = useId(),
    t = useThread(id),
    { toggleMute } = useModel();
  if (!t || t.kind !== "channel") return <Missing />;
  const slug =
    t.name
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "") || "channel";
  return (
    <Page>
      <Header title="Channel information" />
      <Body>
        <Avatar name={t.name} photo={threadPhoto(id)} size={88} />
        <Txt role="hero">{t.name}</Txt>
        <Txt>{t.description || "No description yet."}</Txt>
        <Card>
          <Row
            title="Public link"
            detail={`cirra.example/${slug}${id === "notes" ? "" : "-" + id.split("-").pop()}`}
            leading={<Icon name="link-outline" />}
          />
          <Row
            title="Subscribers"
            detail={String(t.subscribers || 0)}
            leading={<Icon name="people-outline" />}
          />
          <Row
            title="Notifications"
            trailing={
              <Switch
                accessibilityLabel="Channel notifications"
                value={!t.muted}
                onValueChange={() => toggleMute(id)}
              />
            }
          />
        </Card>
        <Button
          label="Back to feed"
          onPress={() =>
            router.canGoBack()
              ? router.back()
              : router.replace({ pathname: "/channel", params: { id } })
          }
        />
      </Body>
    </Page>
  );
}
export function NewChannel() {
  const [name, setName] = useState(""),
    [description, setDescription] = useState("");
  const { create } = useModel();
  return (
    <Page>
      <Header title="New channel" />
      <Body>
        <Avatar name={name || "New channel"} size={76} />
        <Field
          accessibilityLabel="Channel name"
          placeholder="Channel name"
          value={name}
          onChangeText={setName}
          maxLength={50}
        />
        <Field
          accessibilityLabel="Channel description"
          placeholder="Description"
          value={description}
          onChangeText={setDescription}
          multiline
          maxLength={240}
          style={{ minHeight: 100, textAlignVertical: "top" }}
        />
        <Button
          label="Create Channel"
          disabled={!name.trim()}
          onPress={() => {
            const id = create("channel", name.trim(), description.trim(), []);
            router.dismissTo("/chats");
            router.push({ pathname: "/channel", params: { id } });
          }}
        />
      </Body>
    </Page>
  );
}
