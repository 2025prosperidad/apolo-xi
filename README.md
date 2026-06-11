# APOLO XI — Agripac Boliviana

Sistema de gestión de **producción de semilla híbrida bajo contrato**. Migración del aplicativo original de AppSheet a una arquitectura moderna y escalable.

> **Demo funcional** - Diseño moderno, UX completa, datos de prueba en memoria. Listo para presentar y ampliar con base de datos.

## 🎯 Características

- ✅ **Módulo Planificación 100% funcional**: CRUD contratos, asignar lotes, reportes PDF imprimibles
- ✅ **6 módulos navegables** con estructura propuesta: Siembras, Cosecha, Secado, Beneficiamiento, LAS, Fumigaciones
- ✅ **Diseño corporativo**: verde de Agripac, sidebar, tabla interactiva con modales
- ✅ **18 contratos reales**: datos de prueba de capturas originales
- ✅ **Sin dependencias externas**: next.js, react, tailwind — nada más

## 🚀 Arrancar en 30 segundos

```bash
git clone https://github.com/tu-usuario/apolo-xi.git
cd apolo-xi
npm install
npm run dev
```

Luego abre **http://localhost:3000**

## 📦 Stack

| Capa | Tecnología |
|------|-----------|
| Frontend / Backend | **Next.js 16** + React 19 + TypeScript |
| Estilos | **Tailwind CSS 4** |
| Iconos | lucide-react |
| Validación | Zod |
| **Base de datos** | **Mock data en memoria** (para presentar) |

## 📋 Características del demo

### ✅ Módulo de Planificación (funcional)

- **Listado** con KPIs: 18 contratos, 2.627 ha, 353 ha asignadas
- **Búsqueda y filtros** por cultivo y estado
- **Panel de detalle** deslizable con todos los datos
- **Crear contrato** (formulario completo)
- **Asignar propiedad** (vincula lotes con área y ratio H:M)
- **Reporte PDF imprimible** (Ctrl+P o botón descargar)
- **Planificación por campaña** (áreas agregadas por cultivo y cliente)

### 📊 Datos incluidos

- **4 cultivos**: Maíz 🌽, Sorgo 🌾, Milheto 🌱, Soya 🫘
- **3 clientes/obtentores**: Advanta, Nuseed Brasil, Agripac
- **18 contratos reales** con parámetros de producción (ratio H:M, aislamiento, densidad)
- **11 lotes** en 4 propiedades

### 🔜 Módulos preview

Siembras · Cosecha · Secado · Beneficiamiento · LAS · Fumigaciones — con estructura propuesta según estándares de certificación de semilla.

## 🔄 Próximos pasos (para producción)

Para escalar a producción, es simple:

1. **Agregar base de datos**
   ```bash
   # Opción 1: PostgreSQL (recomendado)
   docker run --name apolo-db -e POSTGRES_PASSWORD=secret -d postgres
   
   # Opción 2: Usar Supabase cloud (gratis)
   https://supabase.com
   ```

2. **Conectar Prisma**
   ```bash
   npm install prisma @prisma/client
   npx prisma init
   # Configurar DATABASE_URL
   npx prisma migrate dev
   ```

3. **Migrar mock data → queries de verdad**
   - Copiar `src/lib/mock-data.ts` → `prisma/seed.ts`
   - Cambiar imports en `queries.ts` de mock → prisma

4. **Deploy**
   - Push a GitHub
   - Conectar a **Vercel** o **Railway** (gratis el primer mes)

## 🌐 Deploy gratis en 1 clic

### Vercel (recomendado para Next.js)

```bash
# 1. Push a GitHub
git push origin main

# 2. Ve a https://vercel.com
# → New Project → Import repo → Deploy

# ¡Listo! Tu app está en: apolo-xi.vercel.app
```

### Railway (todo incluido)

```bash
# 1. Push a GitHub
# 2. Ve a https://railway.app
# → New Project → Deploy from GitHub
# ¡Listo! Incluye PostgreSQL si lo necesitas después
```

## 📝 Notas para el equipo

- **Sin persistencia de datos**: En modo demo, las acciones (crear contrato, asignar) simulan guardado pero no persisten entre reloads
- **Para producción**: Descomenta Prisma (ya está en las queries, comentado) y conecta la BD
- **Datos de prueba**: Están en `src/lib/mock-data.ts` — cambiar aquí para ajustar el demo

## 📁 Estructura

```
src/
├── app/(app)/
│   ├── page.tsx                 Menú principal
│   └── planificacion/
│       ├── page.tsx             Sub-menú
│       ├── registro/            ★ Módulo FUNCIONAL
│       └── campana/             Resumen por campaña
├── components/                  Sidebar, Topbar, UI
├── lib/
│   ├── mock-data.ts             ★ Datos de prueba
│   ├── queries.ts               Acceso a datos
│   ├── actions.ts               Server actions
│   └── labels.ts, utils.ts      Utilidades
```

---

**¿Preguntas?** Ver la rama `main` en GitHub o contacta al equipo de Agripac.

Hecho con ❤️ para Agripac Boliviana.
