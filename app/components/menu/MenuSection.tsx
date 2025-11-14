import React, { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import MenuItem, { Product } from "./MenuItem";

export interface Category {
  id: number;
  name: string;
  products: Product[];
}

interface MenuSectionProps {
  category: Category;
  onUpdateCategory: (id: number, name: string) => void;
  onDeleteCategory: (id: number) => void;
  onCreateProduct: (categoryId: number, name: string, price: string) => void;
  onUpdateProduct: (productId: number, name: string, price: string) => void;
  onDeleteProduct: (productId: number) => void;
}

export default function MenuSection({
  category,
  onUpdateCategory,
  onDeleteCategory,
  onCreateProduct,
  onUpdateProduct,
  onDeleteProduct,
}: MenuSectionProps) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(category.name);

  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        {editing ? (
          <TextInput
            style={[styles.input, { flex: 1 }]}
            value={name}
            onChangeText={setName}
          />
        ) : (
          <Text style={styles.title}>{category.name}</Text>
        )}

        <View style={styles.actions}>
          {editing ? (
            <>
              <Pressable
                style={styles.save}
                onPress={() => {
                  onUpdateCategory(category.id, name);
                  setEditing(false);
                }}
              >
                <Text style={styles.saveText}>Guardar</Text>
              </Pressable>

              <Pressable
                style={styles.cancel}
                onPress={() => setEditing(false)}
              >
                <Text style={styles.cancelText}>Cancelar</Text>
              </Pressable>
            </>
          ) : (
            <>
              <Pressable onPress={() => setEditing(true)}>
                <Text style={styles.icon}>✏️</Text>
              </Pressable>

              <Pressable onPress={() => onDeleteCategory(category.id)}>
                <Text style={styles.icon}>🗑️</Text>
              </Pressable>
            </>
          )}
        </View>
      </View>

      {category.products.map((product) => (
        <MenuItem
          key={product.id}
          product={product}
          onUpdate={(name, price) =>
            onUpdateProduct(product.id, name, price)
          }
          onDelete={() => onDeleteProduct(product.id)}
        />
      ))}

      <View style={styles.newProduct}>
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder="Nombre producto"
          value={newName}
          onChangeText={setNewName}
        />
        <TextInput
          style={[styles.input, { width: 70 }]}
          placeholder="Precio"
          keyboardType="numeric"
          value={newPrice}
          onChangeText={setNewPrice}
        />

        <Pressable
          style={styles.save}
          onPress={() => {
            if (!newName || !newPrice) return;
            onCreateProduct(category.id, newName, newPrice);
            setNewName("");
            setNewPrice("");
          }}
        >
          <Text style={styles.saveText}>Nuevo</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 20,
    paddingBottom: 10,
    borderBottomWidth: 2,
    borderColor: "#4a1f1a",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    color: "#4a1f1a",
    fontWeight: "bold",
    flex: 1,
  },
  input: {
    backgroundColor: "#fff",
    padding: 6,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#4a1f1a",
  },
  actions: {
    flexDirection: "row",
  },
  icon: { 
    fontSize: 22,
    marginLeft: 10,
  },
  save: {
    backgroundColor: "#4a1f1a",
    padding: 6,
    borderRadius: 4,
    marginLeft: 10,
  },
  saveText: {
    color: "white",
  },
  cancel: {
    backgroundColor: "#ff0202",
    padding: 6,
    borderRadius: 4,
    marginLeft: 10,
  },
  cancelText: {
    color: "white",
  },
  newProduct: {
    flexDirection: "row",
    marginTop: 14,
    alignItems: "center",
  },
});
