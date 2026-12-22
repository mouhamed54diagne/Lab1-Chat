
import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Pressable,
  Keyboard,
} from "react-native";
import { Image } from "expo-image";

type Message = {
  id: string;
  text: string;
  mine: boolean;
};

const START_MESSAGES: Message[] = [
  { id: "1", text: "Hi!", mine: false },
  { id: "2", text: "Hello Awa 👋", mine: true },
  { id: "3", text: "Ready for the lab?", mine: false },
];

function Bubble({ text, mine }: { text: string; mine?: boolean }) {
  return (
    <View style={[styles.bubble, mine && styles.bubbleMine]}>
      <Text style={mine ? styles.textMine : styles.textOther}>
        {text}
      </Text>
    </View>
  );
}

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>(START_MESSAGES);
  const [draft, setDraft] = useState("");

  function send() {
    const message = draft.trim();

    if (!message) return;

    const nextMessage: Message = {
      id: `${Date.now()}-${messages.length}`,
      text: message,
      mine: true,
    };

    setMessages((previous) => [...previous, nextMessage]);
    setDraft("");
    Keyboard.dismiss();
  }

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Image
          source={{ uri: "https://i.pravatar.cc/100" }}
          style={styles.avatar}
          contentFit="cover"
        />
        <Text style={styles.name}>Awa Diop</Text>
      </View>

      <ScrollView
        style={styles.messages}
        contentContainerStyle={styles.messagesContent}
        keyboardShouldPersistTaps="handled"
      >
        {messages.map((message) => (
          <Bubble
            key={message.id}
            text={message.text}
            mine={message.mine}
          />
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <TextInput
          style={styles.input}
          placeholder="Write a message…"
          value={draft}
          onChangeText={setDraft}
          onSubmitEditing={send}
          returnKeyType="send"
        />

        <Pressable
          style={styles.send}
          onPress={send}
          accessibilityRole="button"
          accessibilityLabel="Send message"
        >
          <Text style={styles.sendLabel}>➤</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#fff",
  },

  header: {
    height: 60,
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },

  name: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#222",
  },

  messages: {
    flex: 1,
    backgroundColor: "#f4f4f4",
  },

  messagesContent: {
    paddingVertical: 8,
  },

  bubble: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 14,
    maxWidth: "75%",
    margin: 8,
    alignSelf: "flex-start",
  },

  bubbleMine: {
    backgroundColor: "#1a5276",
    alignSelf: "flex-end",
  },

  textMine: {
    color: "#fff",
    fontSize: 15,
  },

  textOther: {
    color: "#222",
    fontSize: 15,
  },

  footer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    backgroundColor: "#fff",
  },

  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 20,
    paddingHorizontal: 14,
    height: 40,
    color: "#222",
  },

  send: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#1a5276",
    justifyContent: "center",
    alignItems: "center",
  },

  sendLabel: {
    color: "#fff",
    fontSize: 16,
  },
});
