# 🟦 Hola Mundo TS: Dominando TypeScript

Este repositorio es una guía completa de aprendizaje para **TypeScript**, estructurada de forma modular para cubrir desde los tipos de datos más básicos hasta la integración profesional con **React** y **Node.js**. 

Cada sección incluye ejemplos de código prácticos y guías en formato PDF para reforzar la teoría.

---

## 📂 Contenido del Repositorio

El código fuente se organiza en la carpeta `src/` siguiendo esta ruta de aprendizaje:

### 1. Tipos Básicos (`01_basic_types`)
Fundamentos del tipado estático en TS.
* **Primitivos y Arrays:** Tipado de variables y arreglos.
* **Tuplas y Enums:** Estructuras de datos fijas y enumeraciones.
* **Funciones:** Tipado de parámetros y retornos (incluyendo `never`).

### 2. Tipos Avanzados (`02_advanced_types`)
Conceptos de tipado flexible y seguro.
* **Uniones e Intersecciones:** Combinación de tipos.
* **Control de Nulos:** Optional chaining y Nullish coalescing.
* **Type Assertions & Narrowing:** Refinamiento de tipos en tiempo de ejecución.

### 3. Programación Orientada a Objetos (`03_poo_ts`)
Implementación de clases e interfaces siguiendo estándares de industria.
* **Clases y Herencia:** Uso de `protected`, `abstract` y sobrescritura de métodos.
* **Encapsulamiento:** Getters, setters y propiedades de solo lectura.
* **Interfaces:** Contratos de objetos y firmas de índice.

### 4. Genéricos (`04_generics_ts`)
Creación de componentes de código reutilizables.
* **Funciones y Clases Genéricas:** Flexibilidad con seguridad de tipo.
* **Restricciones:** Uso de `extends` y el operador `keyof`.
* **Utility Types:** Herramientas integradas de TS.

### 5. Módulos y Ecosistema (`05_modules_ts` & `06_nodejs_ts`)
* **Módulos:** Importaciones, exportaciones y coexistencia con JS.
* **Node.js:** Configuración e integración en entornos de servidor.

### 6. Frontend Moderno (`07_react_ts`)
* **React + Vite:** Proyecto configurado con Vite, ESLint y tipado estricto para componentes.

---

## 📚 Documentación Adjunta
Encontrarás archivos **PDF** explicativos en las carpetas de los módulos principales (ej. `0300_poo_ts.pdf`, `0500_modules_ts.pdf`) que sirven como material de referencia teórica.

---

## 🛠️ Configuración y Uso

### Instalación
Clona el repositorio e instala las dependencias necesarias:
```bash
npm install
```
### Scripts Disponibles
Al utilizar Vite y TypeScript, puedes usar los siguientes comandos:

`npm run dev`: Inicia el servidor de desarrollo (para el módulo de React).

`npm run build`: Compila el proyecto a la carpeta /dist.

`npm run lint`: Ejecuta ESLint para verificar la calidad del código.

### Ejecución de archivos individuales
Para probar scripts de lógica pura, se recomienda usar ts-node:

``` bash
npx ts-node src/01_basic_types/0100_hello.ts
```
