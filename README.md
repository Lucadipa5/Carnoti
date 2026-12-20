# 🥩 Carnoti — E-Commerce Fullstack

![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-593D88?style=for-the-badge&logo=redux&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot_3-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white)
![Java 17](https://img.shields.io/badge/Java_17-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL_8-005C84?style=for-the-badge&logo=mysql&logoColor=white)
![JWT](https://img.shields.io/badge/JWT_Auth-000000?style=for-the-badge&logo=JSON%20web%20tokens&logoColor=white)

Plataforma **E-Commerce Fullstack** orientada a la comercialización digital de cortes vacunos, porcinos y productos de carnicería gourmet, con gestión integral de catálogo, carrito persistente, flujo de checkout, facturación, envíos y panel de administración protegido por roles.

---

## 🏗️ Arquitectura del Sistema

El proyecto implementa una **arquitectura cliente-servidor desacoplada en 3 capas**, comunicada vía **REST API JSON** con seguridad *stateless* mediante **JSON Web Tokens (JWT)**:

```text
carnoti-ecommerce/
├── frontend/                  # SPA en React 18 + Vite + Tailwind CSS
│   └── src/
│       ├── Redux/             # Estado global (5 Slices + Redux Persist)
│       ├── components/        # Componentes modulares reutilizables
│       ├── views/             # Vistas de Catálogo, Detalle, Carrito, Checkout y Admin
│       ├── routes/            # Ruteo protegido con React Router v6
│       └── hooks/ & utils/    # Custom hooks y cliente HTTP Axios
│
├── backend/                   # API REST en Java 17 + Spring Boot 3
│   └── src/main/java/com/uade/tpo/demo/
│       ├── controllers/       # Endpoints REST y validación de entrada
│       ├── service/           # Lógica de negocio transaccional
│       ├── repository/        # Capa de acceso a datos (Spring Data JPA)
│       ├── entity/            # Modelo relacional ORM (Hibernate)
│       └── exceptions/        # Manejo centralizado de excepciones HTTP
│
└── docker-compose.yml         # Base de datos MySQL 8 lista para levantar
```

---

## ✨ Funcionalidades Principales

* **🔐 Autenticación & Autorización con Roles (JWT):** Registro e inicio de sesión con contraseñas encriptadas (`BCrypt`), protección de rutas y distinción entre clientes compradores y usuarios administradores/vendedores.
* **🧠 Gestión de Estado Global Predecible (Redux Toolkit):** Arquitectura dividida en **5 Slices especializados** (`usuarioSlice`, `productoSlice`, `categoriaSlice`, `carritoSlice`, `pedidoSlice`) con sincronización asíncrona (`createAsyncThunk`) y persistencia local (`redux-persist`).
* **🛒 Catálogo Dinámico & Filtros Combinados:** Búsqueda en tiempo real, filtrado por categorías (cortes vacunos, porcinos, achuras), control de stock disponible y carga de imágenes *multipart*.
* **💳 Checkout, Pagos, Envíos y Facturación:** Flujo transaccional completo desde la confirmación del carrito hasta la generación del pedido y su comprobante asociado.

---

## 🚀 Ejecución Local Rápida

### 1. Base de Datos (MySQL 8)
Podés usar una instancia local de MySQL o levantarla en segundos con Docker:

```bash
docker compose up -d
```

### 2. Backend (`Spring Boot 3` • Puerto `4002`)

```bash
cd backend
./mvnw spring-boot:run
```
*(En Windows PowerShell: `.\mvnw.cmd spring-boot:run`. Variables configurables vía entorno: `DB_URL`, `DB_USER`, `DB_PASSWORD`, `JWT_SECRET`).*

### 3. Frontend (`React + Vite` • Puerto `5173`)

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

La aplicación quedará corriendo en `http://localhost:5173`.

---

## 🛠️ Stack Tecnológico

| Capa | Tecnologías |
| :--- | :--- |
| **Frontend** | React 18, Vite 5, Redux Toolkit, Redux Persist, React Router v6, Axios, Tailwind CSS |
| **Backend** | Java 17, Spring Boot 3, Spring Security, JWT (`jjwt`), Spring Data JPA / Hibernate, Lombok |
| **Base de Datos & DevOps** | MySQL 8, Maven, Docker Compose |

---

Desarrollado en el marco de **Aplicaciones Interactivas — Ingeniería en Informática (UADE)**.
