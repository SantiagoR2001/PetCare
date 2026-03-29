# 🐾 PetCare App

## 👨💻 Autores

Santiago Jose Reina Pantoja - Juan Manuel Hoyos Aguirre

---

## 📱 Descripción del Proyecto

**PetCare** es una aplicación móvil desarrollada con React Native CLI que permite gestionar información de mascotas.
El usuario puede registrar nuevas mascotas, visualizar una lista con sus datos, consultar detalles individuales y recibir consejos de cuidado en español.

---

## 🚀 Características

- 📋 Listado de mascotas
- 🔍 Vista de detalle por mascota
- 📝 Registro de nuevas mascotas (formulario controlado)
- 💡 Consejos de cuidado
- 🔄 Navegación combinada (Stack + Tabs)
- 🎨 Interfaz intuitiva y moderna gestionada a través de StyleSheet

---

## 🛠️ Tecnologías Utilizadas

- React Native CLI
- JavaScript (ES6+)
- React Navigation (Stack & Tabs)
- Hooks:
  - useState
  - useEffect

---

## 📁 Estructura del Proyecto

```
src/
 ├── navigation/
 │    ├── AppNavigator.js
 │
 ├── screens/
 │    ├── PetDetailScreen.js
 │    ├── PetListScreen.js
 │    ├── RegisterPetScreen.js
 │    ├── TipsScreen.js
 │
 ├── styles/
 │    ├── PetDetailStyles.js
 │    ├── PetListStyles.js
 │    ├── RegisterPetStyles.js
 │    ├── TipsStyles.js
 │
 ├── data/
 │    ├── mockPetsData.js
 │    ├── tipsData.js
```

---

## ⚙️ Instalación y Ejecución

### 1️⃣ Clonar el repositorio

```bash
git clone https://github.com/TU_USUARIO/PetCare.git
cd PetCare
```

---

### 2️⃣ Instalar dependencias

```bash
npm install
```

---

### 3️⃣ Iniciar Metro Bundler

```bash
npx react-native start
```

> ⚠️ Si aparece error de puerto o caché:

```bash
npx react-native start --reset-cache
```

---

### 4️⃣ Ejecutar en Android

```bash
npx react-native run-android
```

---

## 📌 Requisitos

- Node.js instalado
- Android Studio configurado
- Emulador Android o dispositivo físico
- SDK de Android correctamente instalado
- JDK (Java Development Kit) instalado

---

## ⚠️ Problemas Comunes

### ❌ Puerto 8081 ocupado

```bash
npx kill-port 8081
```

---

### ❌ Error con Gradle

```bash
cd android
.\gradlew clean
cd ..
npx react-native run-android
```

---

### ❌ Error con caché

```bash
npx react-native start --reset-cache
```

---

## 📌 Notas

- La aplicación no utiliza persistencia de datos permanente.
- Los datos de las mascotas son simulados localmente en memoria (`mockPetsData.js`).
- Los consejos se cargan desde un archivo interno mapeado al español (`tipsData.js`).

---

## 🎯 Buenas Prácticas Aplicadas

- Código de desarrollo (variables y funciones) en inglés; UI en español.
- Componentes 100% funcionales con hooks (useState, useEffect).
- Separación de estilos por archivo.
- Navegación estructurada usando React Navigation moderno.
- Arquitectura limpia y modular orientada a carpetas por responsabilidad.

---
