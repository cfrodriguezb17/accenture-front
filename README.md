# 📝 To-Do App con Ionic & Angular

Bienvenido a la **To-Do App**, una aplicación moderna y funcional para gestionar tus tareas diarias, desarrollada con **Ionic Framework** y **Angular**.

## 🚀 Características Principales

Esta aplicación permite gestionar tus pendientes de manera eficiente con las siguientes funcionalidades:

- **Crear Tareas**: Añade nuevas tareas rápidamente mediante el botón flotante (+).
- **Gestión de Categorías**:
  - Crea tus propias categorías para organizar tus tareas (Ej: Trabajo, Personal, Compras).
  - Filtra las tareas visualizadas por categoría.
- **Marcar como Completado**: Usa el checkbox para marcar tareas como realizadas.
- **Eliminar Tareas**: Elimina tareas que ya no necesites.

> [!IMPORTANT] > **¿Cómo eliminar una tarea?**
> Para mantener la interfaz limpia y evitar borrados accidentales, la opción de eliminar está oculta.
> **Debes deslizar (swipe) la tarea hacia la izquierda** para revelar el botón rojo de eliminación (icono de basura).

## 🛠️ Requisitos Previos

Antes de empezar, asegúrate de tener instalado:

1.  **Node.js** (versión LTS recomendada).
2.  **Ionic CLI**:
    ```bash
    npm install -g @ionic/cli
    ```

## 📦 Instalación y Despliegue

Sigue estos pasos para ejecutar la aplicación en tu entorno local.

### 1. Clonar e Instalar Dependencias

Navega a la carpeta del proyecto e instala las librerías necesarias:

```bash
npm install
```

### 2. Ejecutar en Web (Modo Desarrollo)

Para ver la aplicación en tu navegador mientras desarrollas:

```bash
ionic serve
```

Esto abrirá la app en `http://localhost:8100/`.

### 3. Despliegue en Android

Esta aplicación utiliza **Capacitor** para generar la versión nativa.

1.  **Generar la build web**:

    ```bash
    ionic build
    ```

2.  **Añadir la plataforma Android** (si no existe):

    ```bash
    ionic cap add android
    ```

3.  **Sincronizar cambios** (copia la build web al proyecto nativo):

    ```bash
    ionic cap sync
    ```

4.  **Abrir en Android Studio**:
    ```bash
    ionic cap open android
    ```
    Una vez en Android Studio, espera a que Gradle sincronice y presiona el botón **Run (▶)** para instalar la app en tu emulador o dispositivo conectado.

### 4. Generar APK (Instalable)

Si deseas generar el archivo `.apk` para compartirlo e instalarlo manualmente en dispositivos Android:

1.  Asegúrate de haber ejecutado `ionic cap sync`.
2.  Desde la terminal, navega a la carpeta de Android:
    ```bash
    cd android
    ```
3.  Genera el APK de depuración (Debug APK) usando Gradle:

    - **Windows**:
      ```powershell
      ./gradlew assembleDebug
      ```
    - **Mac/Linux**:
      ```bash
      ./gradlew assembleDebug
      ```

4.  Una vez finalizado, encontrarás el archivo APK en:
    `android/app/build/outputs/apk/debug/app-debug.apk`

    > **Nota**: Este APK es de "debug" y no está firmado para la Play Store, pero sirve para probar en dispositivos físicos activando la instalación desde "Orígenes desconocidos".

---

**Desarrollado con ❤️ usando Ionic**
