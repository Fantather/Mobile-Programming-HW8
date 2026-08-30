import { useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ContactCard } from "@/components/contact-card";
import { Contact } from "@/types/contact";

const HomeScreen = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const canAdd = name.trim().length > 0 && phone.trim().length > 0;

  const addContact = () => {
    if (!canAdd) {
      return;
    }
    const newContact: Contact = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      name: name.trim(),
      phone: phone.trim(),
    };
    setContacts((prev) => [newContact, ...prev]);
    setName("");
    setPhone("");
  };

  const deleteContact = (id: string) => {
    setContacts((prev) => prev.filter((contact) => contact.id !== id));
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <FlatList
          data={contacts}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => (
            <ContactCard contact={item} onDelete={() => deleteContact(item.id)} />
          )}
          ListHeaderComponent={
            <View>
              <Text style={styles.title}>Контакты</Text>

              <View style={styles.form}>
                <TextInput
                  style={styles.input}
                  placeholder="Имя"
                  placeholderTextColor="#a0a0a0"
                  value={name}
                  onChangeText={setName}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Телефон"
                  placeholderTextColor="#a0a0a0"
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                />
                <TouchableOpacity
                  style={[styles.addButton, !canAdd && styles.addButtonDisabled]}
                  onPress={addContact}
                  disabled={!canAdd}
                  activeOpacity={0.8}
                >
                  <Text style={styles.addButtonText}>Добавить контакт</Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.sectionTitle}>
                {contacts.length > 0 ? `Список контактов (${contacts.length})` : ""}
              </Text>
            </View>
          }
          ListEmptyComponent={<Text style={styles.emptyText}>Список контактов пуст</Text>}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  flex: {
    flex: 1,
  },
  list: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0f0f0f",
    marginBottom: 16,
  },
  form: {
    gap: 10,
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: "#0f0f0f",
  },
  addButton: {
    backgroundColor: "#e02b2b",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
  },
  addButtonDisabled: {
    backgroundColor: "#e5b3b3",
  },
  addButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#606060",
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: "#a0a0a0",
    textAlign: "center",
    marginTop: 12,
  },
});

export default HomeScreen;
