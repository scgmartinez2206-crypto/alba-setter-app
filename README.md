# ✨ Alba Beauty & Academy - Sistema de Gestión para Setters

Sistema profesional web para Setters de Alba Beauty & Academy, construido con **React**, **Firebase** y **Netlify**.

## 🎯 Características

✅ **Autenticación segura** con Firebase Authentication  
✅ **Dashboard en tiempo real** con KPIs  
✅ **Checklist de apertura/cierre** funcional  
✅ **Tracker de prospectos** con Firestore  
✅ **Catálogo de productos** actualizado  
✅ **Guiones por escenario** (6 opciones)  
✅ **Sistema de objeciones** (13 respuestas probadas)  
✅ **Multi-usuario** con control de admin  
✅ **Datos sincronizados en la nube**  
✅ **Diseño profesional** y responsivo  

## 🚀 Inicio Rápido

### Requisitos Previos

- Node.js 18.16.0+ (recomendado)
- npm 9.0+
- Proyecto Firebase creado

### Instalación Local

#### Opción 1: Script automático (Recomendado)

**Windows:**
```bash
.\SETUP.bat
```

**Mac/Linux:**
```bash
chmod +x SETUP.sh
./SETUP.sh
```

#### Opción 2: Manual

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/alba-setter-app.git
cd alba-setter-app

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npm start
```

La aplicación estará disponible en `http://localhost:3000`

**⚠️ IMPORTANTE:** Las variables de entorno ya están en `.env.local` para desarrollo.

### Variables de Entorno

El archivo `.env` ya incluye tus credenciales Firebase. Si necesitas cambiarlas:

```env
REACT_APP_FIREBASE_API_KEY=tu_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=tu_auth_domain
REACT_APP_FIREBASE_PROJECT_ID=tu_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=tu_storage_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
REACT_APP_FIREBASE_APP_ID=tu_app_id
```

## 📦 Build para Producción

```bash
npm run build
```

Esto crea una carpeta `build/` lista para publicar.

## 🌐 Desplegar en Netlify

⭐ **Lee el archivo `GITHUB_NETLIFY_SETUP.md` para instrucciones detalladas.**

### Quick Start - Deploy automático

1. Sube tu código a GitHub
2. Ve a https://netlify.com → "New site from Git"
3. Conecta tu repositorio GitHub
4. Agrega las **variables de entorno Firebase** en Netlify
5. ¡Listo! Cada `git push` desplegará automáticamente

### Deploy manual

```bash
npm run build
npm install -g netlify-cli
netlify deploy --prod --dir=build
```

## 📊 Estructura del Proyecto

```
alba-setter-app/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── DashboardHome.jsx
│   │   ├── ChecklistApertura.jsx
│   │   ├── Productos.jsx
│   │   ├── Guiones.jsx
│   │   ├── Objeciones.jsx
│   │   └── Tracker.jsx
│   ├── pages/
│   │   ├── Login.jsx
│   │   └── Dashboard.jsx
│   ├── firebase.js
│   ├── App.jsx
│   ├── index.js
│   └── index.css
├── public/
│   ├── index.html
│   └── .nojekyll
├── .github/
│   └── workflows/
│       └── deploy.yml (CI/CD automático)
├── package.json
├── package-lock.json
├── .env.local (desarrollo)
├── .env.example
├── .nvmrc (Node.js 18.16.0)
├── netlify.toml
├── GITHUB_NETLIFY_SETUP.md (⭐ Lee esto!)
├── SETUP.bat / SETUP.sh
└── README.md
```

## 🔐 Firebase Setup

### Base de Datos (Firestore)

La colección `prospects` guarda automáticamente los prospectos:

```json
{
  "name": "Laura Pérez",
  "phone": "+1 (555) 123-4567",
  "product": "Paquete 1",
  "temperature": "caliente",
  "userId": "user-id",
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

### Reglas de Seguridad (Firestore)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /prospects/{document=**} {
      allow read, write: if request.auth.uid == resource.data.userId;
      allow create: if request.auth.uid != null;
    }
  }
}
```

## 👤 Autenticación

- **Login**: Email + Contraseña (Firebase Auth)
- **Persistencia**: La sesión se mantiene activa
- **Multi-usuario**: Cada usuario solo ve sus propios prospectos

## 📱 Responsive Design

La aplicación es totalmente responsiva:
- ✅ Desktop (1920px+)
- ✅ Tablet (768px - 1024px)
- ✅ Móvil (320px - 767px)

## 🛠️ Stack Técnico

| Tecnología | Versión | Propósito |
|-----------|---------|----------|
| React | 18.2+ | Frontend |
| Firebase | 10.7+ | Base de datos + Auth |
| react-scripts | 5.0+ | Build & Dev |
| Netlify | - | Hosting |

## 📝 Licencia

Propiedad de Alba Beauty & Academy

## 📞 Soporte

Para dudas o problemas:
- Email: stefanymarketology@gmail.com
- WhatsApp: [Tu número]

---

**Hecho con 💜 para Alba Beauty & Academy**
