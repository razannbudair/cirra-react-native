import React, {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

export const DEMO_CODE = "123456";
export const countries = [
  { name: "Jordan", dial: "+962", flag: "🇯🇴" },
  { name: "Palestine", dial: "+970", flag: "🇵🇸" },
  { name: "United Kingdom", dial: "+44", flag: "🇬🇧" },
  { name: "United States", dial: "+1", flag: "🇺🇸" },
];
export const contacts = [
  {
    id: "amina",
    photo: require("../assets/hills.png"),
    name: "Amina Noor",
    status: "Online",
    handle: "@amina.noor",
    color: "#B96D63",
  },
  {
    id: "lina",
    photo: require("../assets/avatar.png"),
    name: "Lina Haddad",
    status: "Online",
    handle: "@lina.h",
    color: "#7259C1",
  },
  {
    id: "omar",
    photo: require("../assets/coast.png"),
    name: "Omar Salem",
    status: "Last seen 12 minutes ago",
    handle: "@omar.s",
    color: "#3D8573",
  },
  {
    id: "sami",
    photo: require("../assets/lake.png"),
    name: "Sami Nasser",
    status: "Last seen yesterday",
    handle: "@sami.n",
    color: "#437A9C",
  },
];
export type Contact = (typeof contacts)[number];
export type Message = {
  id: string;
  from: string;
  text: string;
  time: string;
  image?: number;
  views?: number;
  reaction?: string;
};
export type Thread = {
  id: string;
  kind: "private" | "group" | "channel";
  name: string;
  members: string[];
  description: string;
  time: string;
  messages: Message[];
  owner?: string;
  pinned?: boolean;
  muted?: boolean;
  unread?: number;
  subscribers?: number;
};
export const person = (id: string) => contacts.find((c) => c.id === id);
export const colors = ["#096CA8", "#644BC4", "#187568", "#A04167"];
export const gallery = [
  {
    image: require("../assets/lake.png"),
    title: "Blue Hour",
    caption: "The last light over the lake.",
    date: "May 22, 2026",
  },
  {
    image: require("../assets/hills.png"),
    title: "Weekend Trail",
    caption: "A quiet trail above the valley.",
    date: "May 23, 2026",
  },
  {
    image: require("../assets/coast.png"),
    title: "Coastal Walk",
    caption: "A break between studio sessions.",
    date: "May 24, 2026",
  },
];
const dm = (id: string): Thread => ({
  id,
  kind: "private",
  name: person(id)?.name || "Contact",
  members: [id],
  description: "",
  time: "Now",
  messages: [],
});
export function threadPhoto(id: string) {
  if (id === "studio") return gallery[1].image;
  if (id === "weekend") return gallery[0].image;
  if (id === "notes") return gallery[2].image;
  return person(id)?.photo;
}

export const initialThreads: Thread[] = [
  {
    id: "studio",
    kind: "group",
    name: "Studio Club",
    members: ["amina", "lina", "omar"],
    owner: "amina",
    description:
      "A small space for studio updates, feedback and weekend plans.",
    time: "10:42",
    pinned: true,
    messages: [
      {
        id: "s1",
        from: "amina",
        text: "Can everyone bring one sketch to the studio?",
        time: "10:34",
      },
      {
        id: "s2",
        from: "omar",
        text: "I’ll bring the layout and the color samples.",
        time: "10:38",
      },
      {
        id: "s3",
        from: "lina",
        text: "Perfect. See you at ten!",
        time: "10:42",
      },
    ],
  },
  {
    ...dm("lina"),
    time: "10:22",
    unread: 3,
    messages: [
      {
        id: "l1",
        from: "lina",
        text: "Hey! Are you still up for the trail this weekend?",
        time: "10:18",
      },
      {
        id: "l2",
        from: "me",
        text: "Yes! Which trail are you thinking of?",
        time: "10:20",
      },
      {
        id: "l3",
        from: "lina",
        text: "The lakeside trail. I added a few photos to our gallery.",
        time: "10:22",
      },
    ],
  },
  {
    id: "notes",
    kind: "channel",
    name: "Campus Notes",
    members: [],
    description: "Useful notes and small updates from around campus.",
    subscribers: 642,
    time: "10:15",
    messages: [
      {
        id: "notes-intro",
        from: "notes",
        text: "The campus studio opens at nine tomorrow. Bring your sketchbook.",
        time: "09:20",
        views: 128,
      },
      {
        id: "notes-trail",
        from: "notes",
        text: "A quiet moment on the weekend trail.",
        time: "10:15",
        views: 96,
        image: 1,
      },
    ],
  },
  {
    id: "weekend",
    kind: "group",
    name: "Weekend Crew",
    members: ["omar", "sami"],
    owner: "omar",
    description: "Coffee and weekend plans.",
    muted: true,
    time: "Yesterday",
    messages: [
      { id: "w1", from: "sami", text: "Same place this week?", time: "17:05" },
    ],
  },
  {
    ...dm("omar"),
    time: "Yesterday",
    messages: [
      {
        id: "o1",
        from: "omar",
        text: "I saved the presentation notes for you.",
        time: "16:30",
      },
    ],
  },
];
type Model = {
  threads: Thread[];
  phone: string;
  setPhone: (s: string) => void;
  signedIn: boolean;
  setSignedIn: (v: boolean) => void;
  dark: boolean;
  setDark: (v: boolean) => void;
  accent: string;
  setAccent: (v: string) => void;
  size: number;
  setSize: (v: number) => void;
  openContact: (id: string) => void;
  markRead: (id: string) => void;
  send: (id: string, body: string) => void;
  reactTo: (id: string, postId: string, symbol: string) => void;
  toggleMute: (id: string) => void;
  create: (
    kind: "group" | "channel",
    name: string,
    description: string,
    members: string[],
  ) => string;
};
const Context = createContext<Model | null>(null);
let sequence = 0;
const uid = () => `${Date.now()}-${++sequence}`;
export function AppState({ children }: { children: ReactNode }) {
  const [threads, setThreads] = useState(initialThreads);
  const [phone, setPhone] = useState("");
  const [signedIn, setSignedIn] = useState(false);
  const [dark, setDark] = useState(false);
  const [accent, setAccent] = useState(colors[0]);
  const [size, setSize] = useState(15);
  const update = (id: string, fn: (t: Thread) => Thread) =>
    setThreads((prev) => prev.map((t) => (t.id === id ? fn(t) : t)));
  const openContact = (id: string) =>
    setThreads((prev) =>
      prev.some((t) => t.id === id) ? prev : prev.concat(dm(id)),
    );
  const markRead = (id: string) =>
    update(id, (t) => (t.unread ? { ...t, unread: 0 } : t));
  const reactTo = (id: string, postId: string, symbol: string) =>
    update(id, (thread) => ({
      ...thread,
      messages: thread.messages.map((post) =>
        post.id === postId
          ? { ...post, reaction: post.reaction === symbol ? undefined : symbol }
          : post,
      ),
    }));
  const toggleMute = (id: string) =>
    update(id, (t) => ({ ...t, muted: !t.muted }));
  const send = (id: string, body: string) => {
    const text = body.trim();
    if (!text) return;
    const time = new Date().toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    });
    const message = { id: uid(), text, from: "me", time };
    setThreads((previous) => {
      const chat = previous.find((thread) => thread.id === id);
      if (!chat) return previous;
      const updated = { ...chat, time, messages: [...chat.messages, message] };
      return [updated, ...previous.filter((thread) => thread.id !== id)];
    });
  };
  const create: Model["create"] = (kind, name, description, members) => {
    const id = uid();
    setThreads((prev) => [
      {
        id,
        kind,
        name,
        description,
        members,
        owner: "me",
        time: "Now",
        subscribers: 0,
        messages:
          kind === "channel"
            ? [
                {
                  id: uid(),
                  from: id,
                  text: description || `Welcome to ${name}!`,
                  time: "Now",
                  views: 0,
                },
                {
                  id: uid(),
                  from: id,
                  text: `A first look at ${name}`,
                  image: 2,
                  time: "Now",
                  views: 0,
                },
              ]
            : [],
      },
      ...prev,
    ]);
    return id;
  };
  return (
    <Context.Provider
      value={{
        threads,
        phone,
        setPhone,
        signedIn,
        setSignedIn,
        dark,
        setDark,
        accent,
        setAccent,
        size,
        setSize,
        openContact,
        markRead,
        toggleMute,
        reactTo,
        send,
        create,
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useModel() {
  const state = useContext(Context);
  if (!state) throw new Error("AppState is missing");
  return state;
}
export function useThread(id: string) {
  return useModel().threads.find((t) => t.id === id);
}
