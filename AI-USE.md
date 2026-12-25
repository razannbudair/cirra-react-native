# AI development record

## Prompt actually sent

The student asked ChatGPT to build the complete project described in the previous project prompt:

> طيب  بدي تعملي بروجكت كامل متكامل زي ماهو مطلوب بالبرومت الخاص بالبروجكت نفس ماهو مطلوب 20 شاشة بشكل احترافي وعالي و الديزاين مودرن مريح للعين وسمبل و بيسك وكلشي يكون قوي ابعتلي الملف كامل […]

That prompt referred to the earlier Cirra specification for React Native, Expo Router, 20 screens and fictional local data.

## Output excerpt

The AI produced the initial project and the reusable `MessageBubble` in `src/ui.tsx`. These lines from its output decide which side and color the bubble uses:

~~~tsx
const p = usePalette(),
  { size } = useModel(),
  mine = message.from === "me";
const sender = person(message.from);
// In the enclosing View's style object:
alignSelf: mine ? "flex-end" : "flex-start",
backgroundColor: mine ? p.tint : p.card,
~~~

The component also reads the current text size from app state. The private chat, group chat and appearance preview reuse this component. In the video, show both message directions and then change the text size to demonstrate the link between state and the UI. 


## Revision prompt from the development conversation

> طيب بدي تعدل على البروجكت وتعطيني اياه بشكل احترافي وتراعي كلشي مطلوب التنسيق الخاص بالبروجكت يكون على اعلى مستوى كانه جاهز للتسليم

> يعني حسب المراجع الي اخدناها بالمساق

## Applied AI output

Excerpt from the revised MessageBubble in src/ui.tsx:

~~~tsx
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
~~~

The component reads the current size and theme from context. It places outgoing messages on the right, uses the chosen accent tint, shows the time and adds a double check for outgoing messages. The same component renders the live preview. The revision also adjusted sender colors in dark mode. To demonstrate it, compare the incoming and outgoing messages in Lina's chat, then change the accent and size in Chat Appearance.

The AI-assisted revision also connected broadcast posts to local search and chat previews, assigned senders to gallery items, and fixed the return path from channel information. Describe personal edits and device test results in your own words after performing them.
