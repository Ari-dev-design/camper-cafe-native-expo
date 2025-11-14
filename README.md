# Camper Café Native Expo

## Descripción

Aplicación móvil desarrollada con React Native y Expo, migrada desde una aplicación web React original. Permite gestionar un menú de cafetería con funcionalidades completas de CRUD (Crear, Leer, Actualizar, Eliminar) para categorías y productos.

## Objetivo del Proyecto

Convertir una aplicación React web a React Native manteniendo la misma funcionalidad y diseño conceptual, adaptando la interfaz y el comportamiento al entorno móvil sin perder la estructura lógica del proyecto original.

## Plataformas Soportadas

- Web: http://localhost
- Android: Dispositivos físicos
- Emuladores: Android APK (Bluestacks / Expo Go)
- Acceso remoto: Mediante túneles de Expo

## Diferencias Clave: React Web vs React Native

| Característica   | React Web                | React Native                 |
| ---------------- | ------------------------ | ---------------------------- |
| **Elementos UI** | `div`, `span`, `h1`, `p` | `View`, `Text`, `ScrollView` |
| **Estilos**      | CSS / SCSS               | `StyleSheet.create()`        |
| **DOM**          | Acceso directo al DOM    | No existe DOM                |
| **Eventos**      | `onClick`                | `onPress`                    |
| **Navegación**   | React Router             | Expo Router                  |
| **API Calls**    | `fetch`                  | `fetch` (sin cambios)        |

## Estructura del Proyecto

```
camper-cafe-native-expo/
├── app/
│   ├── _layout.tsx          # Layout global de la aplicación
│   ├── index.tsx            # Pantalla principal
│   └── components/
│       └── menu/
│           ├── MenuItem.tsx     # Componente de producto individual
│           └── MenuSection.tsx  # Componente de categoría
├── assets/                  # Recursos (imágenes, fuentes, etc.)
├── App.config.js           # Configuración de Expo
└── App.js                  # Componente raíz
```

## Instalación y Configuración

### Prerrequisitos

- Node.js instalado
- npm o yarn

### Pasos de Instalación

1. **Instalar Expo CLI globalmente**

   ```bash
   npm install -g expo-cli
   ```

2. **Crear el proyecto**

   ```bash
   npx create-expo-app camper-cafe-native-expo
   ```

3. **Instalar dependencias**

   ```bash
   cd camper-cafe-native-expo
   npm install
   ```

4. **Iniciar el proyecto**
   ```bash
   npx expo start
   ```

## Componentes Principales

### App.js

Componente principal que:

- Carga categorías y productos desde la API
- Gestiona el estado global de la aplicación
- Permite crear y eliminar categorías
- Muestra la interfaz con `ImageBackground`

### Index.tsx

Pantalla principal que:

- Implementa el CRUD completo de categorías y productos
- Gestiona el estado con `useState`
- Obtiene datos con `useEffect`
- Delega la gestión de categorías a `MenuSection`

### MenuSection.tsx

Gestiona cada categoría del menú:

- Edición del nombre de la categoría
- Eliminación de categorías
- Lista interactiva de productos
- Formulario para crear nuevos productos

### MenuItem.tsx

Gestiona productos individuales:

- Vista normal: nombre, precio y botones
- Vista de edición: campos editables
- Funcionalidades de guardar/cancelar

### \_layout.tsx

Layout global que:

- Envuelve todas las pantallas con `<Slot />`
- Aplica imagen de fondo común
- Define estilos base de la aplicación

## Migración de Estilos

Los estilos CSS tradicionales se migraron a `StyleSheet.create()`:

**Antes (CSS):**

```css
.panel {
  background: #fff;
  padding: 20px;
}
```

**Después (React Native):**

```javascript
const styles = StyleSheet.create({
  panel: {
    backgroundColor: "#fff",
    padding: 20,
  },
});
```

### Consideraciones de Estilo

- No se admiten clases CSS
- No hay selectores complejos (`.panel > input`)
- No hay media queries tradicionales
- Propiedades en camelCase (`backgroundColor`)
- Sistema de diseño fluido para móviles

## Sustitución de Elementos HTML

| HTML           | React Native       |
| -------------- | ------------------ |
| `<div>`        | `<View>`           |
| `<h1>`, `<p>`  | `<Text>`           |
| `<button>`     | `<Pressable>`      |
| `<input>`      | `<TextInput>`      |
| `<ul>`, `<li>` | `<View>` repetidos |
| Scroll areas   | `<ScrollView>`     |

## 🔌 Configuración de Red

El archivo `App.config.js` incluye configuración especial para Android que permite:

- Conexiones HTTP personalizadas
- Comunicación con APIs externas
- Configuración de seguridad de red mediante `network_security_config.xml`

## Funcionalidades

- CRUD completo de categorías
- CRUD completo de productos
- Interfaz adaptada a móvil
- Navegación basada en archivos con Expo Router
- Visualización de datos en formato JSON
- Diseño con imagen de fondo personalizada

## Autor

**Aridane Quevedo Cabrera**

## Historial

- **13/11/2025**: Versión inicial del proyecto

---
