# 🚀 Guía de Deploy: GitHub + Netlify

Este proyecto está **100% listo** para publicar. Solo necesitas seguir estos pasos.

---

## 📋 PASO 1: Crear repositorio en GitHub

1. Ve a https://github.com/new
2. **Nombre:** `alba-setter-app`
3. **Descripción:** "Sistema profesional de gestión para Setters de Alba Beauty & Academy"
4. **Privado/Público:** Elige lo que prefieras
5. Clic en "Create repository"
6. Copia la URL (ej: `https://github.com/tu-usuario/alba-setter-app.git`)

---

## 🔧 PASO 2: Subir código a GitHub

En terminal (desde la carpeta del proyecto):

```bash
# Inicializar Git (si no lo está)
git init

# Agregar todos los archivos
git add .

# Commit inicial
git commit -m "🎉 Initial commit - Alba Setter App"

# Renombrar rama a main
git branch -M main

# Agregar repositorio remoto
git remote add origin https://github.com/tu-usuario/alba-setter-app.git

# Subir al repositorio
git push -u origin main
```

✅ **Tu código está en GitHub!**

---

## 🌐 PASO 3: Conectar con Netlify

### Opción A: Auto-deploy con GitHub Actions (⭐ Recomendado)

1. Ve a https://netlify.com
2. Clic en "New site from Git"
3. Conecta tu repositorio GitHub
4. **Build command:** `npm run build`
5. **Publish directory:** `build`
6. En "Advanced build settings", agrega las variables de entorno:

| Clave | Valor |
|-------|-------|
| `REACT_APP_FIREBASE_API_KEY` | `ylxMgAD9OwRWomMUOe2uV3DgA962` |
| `REACT_APP_FIREBASE_AUTH_DOMAIN` | `albabeautysettersystem.firebaseapp.com` |
| `REACT_APP_FIREBASE_PROJECT_ID` | `albabeautyssettersystem` |
| `REACT_APP_FIREBASE_STORAGE_BUCKET` | `albabeautyssettersystem.appspot.com` |
| `REACT_APP_FIREBASE_MESSAGING_SENDER_ID` | `830149463357` |
| `REACT_APP_FIREBASE_APP_ID` | `1:830149463357:web:abc123def456` |
| `REACT_APP_FIREBASE_MEASUREMENT_ID` | `G-XXXXXX` |

7. Clic en "Deploy site"

**¡Listo! Cada push a `main` desplegará automáticamente.**

### Opción B: Deploy manual (más rápido para pruebas)

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=build
```

---

## 🔑 PASO 4: Configurar Secrets en GitHub (si usas CI/CD)

Solo si quieres que GitHub Actions haga el deploy automáticamente:

1. Ve a tu repo → **Settings** → **Secrets and variables** → **Actions**
2. Clic en "New repository secret"
3. Agrega estos secrets:

```
NETLIFY_AUTH_TOKEN=<tu-token>
NETLIFY_SITE_ID=<tu-site-id>
```

**Dónde encontrarlos:**
- Ve a Netlify → Settings → API tokens → "New access token"
- Ve a Netlify → Settings → Site information → "Site ID"

---

## ✅ Checklist de Deploy

- [ ] Repositorio creado en GitHub
- [ ] Código subido (`git push`)
- [ ] Variables de entorno agregadas en Netlify
- [ ] Sitio deployado en Netlify
- [ ] Deploy automático funcionando

---

## 🧪 Verificar que funciona

1. Abre tu sitio en Netlify (ej: `https://alba-app.netlify.app`)
2. Intenta hacer login con Firebase
3. Verifica que la app cargue correctamente
4. Haz cambios locales → `git push` → Verifica que Netlify actualice

---

## 📞 Troubleshooting

### ❌ "Build failed" en Netlify
- Verifica que todas las variables de entorno están agregadas
- Revisa los logs en Netlify → Deploys

### ❌ "Firebase error"
- Verifica las credenciales en `.env.local`
- Asegúrate de que Firebase está activo

### ❌ "Cannot find module"
- Ejecuta `npm install` localmente
- Verifica que `package-lock.json` está versionado

---

## 📂 Archivos que se crearon automáticamente

✅ `.nvmrc` - Especifica Node.js 18.16.0  
✅ `.env.local` - Variables para desarrollo  
✅ `.github/workflows/deploy.yml` - CI/CD automático  
✅ `package-lock.json` - Lock file generado  
✅ `public/.nojekyll` - Para Netlify

---

**¡Tu proyecto está listo! 🎉**

Cualquier duda, revisa el README.md o la documentación de [Netlify](https://docs.netlify.com/) y [Firebase](https://firebase.google.com/docs).
