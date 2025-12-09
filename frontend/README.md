<div align="center">

# 🔌 Collaborate
### Gestión de Proyectos en Tiempo Real (SaaS)

> **WebSockets • Redis • Drag & Drop**

![Python](https://img.shields.io/badge/Python-3.11-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-SocketIO-000000?style=for-the-badge&logo=flask&logoColor=white)
![React](https://img.shields.io/badge/React-Redux-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Redis](https://img.shields.io/badge/Redis-Broker-DC382D?style=for-the-badge&logo=redis&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)

</div>

---

## 📖 Descripción

**Collaborate** es una plataforma de gestión de tareas estilo Kanban (similar a Trello) donde la interactividad es instantánea.

A diferencia de las aplicaciones web tradicionales (Request-Response), este proyecto utiliza una arquitectura orientada a eventos. Si un usuario mueve una tarjeta en su pantalla, el servidor propaga el cambio a todos los demás usuarios conectados en milisegundos, sin necesidad de recargar la página.

---

## 🛠️ Arquitectura en Tiempo Real

| Componente | Tecnología | Función |
| :--- | :--- | :--- |
| **Backend** | 🐍 **Flask + Eventlet** | Servidor asíncrono que maneja conexiones WebSocket persistentes. |
| **Message Broker** | 🔴 **Redis** | Bus de mensajería para sincronizar eventos y "Pub/Sub". |
| **Frontend** | ⚛️ **React + Socket.io** | Cliente que mantiene el túnel abierto y reacciona a eventos del servidor. |
| **Persistencia** | 🐘 **PostgreSQL** | Almacenamiento seguro y relacional de tableros y tarjetas. |

---

## ⚡ Instalación y Despliegue

### 1. Levantar el Stack
El entorno requiere 4 servicios coordinados (App, Client, DB, Broker).

```bash
docker-compose up --build
```

| Servicio | URL | Descripción |
| :--- | :--- | :--- |
| Frontend | http://localhost:5173 | UI Reactiva |
| Backend API | http://localhost:5000 | HTTP + WS Server |
| Redis | localhost:6379 | Broker (Interno) |

---

## 📜 Roadmap & Changelog

<details open>
<summary><b>Ver Progreso del Desarrollo</b></summary>

### [v0.1.0] - Infraestructura Real-Time
**Sprint 1: WebSockets & Redis**
- [x] Configuración de Docker Compose con servicio Redis 7.
- [x] Backend: Implementación de Flask-SocketIO con servidor asíncrono eventlet (Monkey Patching aplicado).
- [x] Frontend: Cliente socket.io-client configurado para transporte dual (WebSocket/Polling).
- [x] Prueba de Concepto: Ping-Pong bidireccional exitoso entre React y Flask.

## 🏗️ Sprint 2: Arquitectura de Tableros (Schema Design)

Ahora que tenemos el "teléfono" (WebSockets) funcionando, necesitamos definir de qué vamos a hablar. Necesitamos una estructura de datos para un tablero Kanban.

### 📋 Project Briefing: Sprint 2

**Objetivo:** Diseñar la base de datos relacional para soportar tableros, listas y tarjetas.
**Entidades:**

1.  **Board:** El tablero general (ej: "Proyecto Web").
2.  **List:** Las columnas (ej: "Por hacer", "En Progreso"). Necesita un campo `position` para saber en qué orden mostrarlas.
3.  **Card:** La tarea individual. También necesita `position` para saber si va arriba o abajo de otra.

**Sprint 3: Interfaz Kanban (Completado)**
- [x] Backend API:
  - Endpoint `GET /api/boards/<id>` con serialización anidada (Board -> Lists -> Cards).
  - Endpoint semilla `POST /api/boards/init` para generación rápida de datos de prueba.
- [x] Frontend Components:
  - Arquitectura de componentes: `Board` > `List` > `Card`.
  - Estilizado CSS flexbox para scroll horizontal y vertical (Look & Feel tipo Trello).
  - Consumo de datos REST para renderizado inicial.

**Sprint 4: Interactividad Local (Completado)**
- [x] Integración de librería `@dnd-kit` (Core, Sortable, Utilities).
- [x] Componente `Card`: Implementación de `useSortable` para transformaciones CSS y listeners de arrastre.
- [x] Componente `List`: Configuración de `SortableContext` y `useDroppable` para zonas de aterrizaje.
- [x] Lógica en `Board`:
  - Algoritmo de detección de colisiones (`closestCorners`).
  - Manejo de eventos `onDragOver` (Movimiento entre listas).
  - Manejo de eventos `onDragEnd` (Reordenamiento con `arrayMove`).
  - Actualización optimista del estado local en React.

**Sprint 5: Sincronización en Vivo**
- [ ] Propagación de eventos de movimiento.

</details>

<br>

<div align="center">
<sub>Proyecto de Portafolio Nivel 3 - Xavier Jonas Cedeño Febres</sub>
</div>

