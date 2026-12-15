# Publicar el sitio en cPanel (Hostinger / sitioshispanos)

**Antes de tocar nada: las cuentas de correo.** Entrar a cPanel → **Email
Accounts** y anotar la lista. No se cambian los servidores de nombres (NS) ni
la configuración de correo: el sitio se sube a `public_html` y nada mas.

## 1. Build de produccion (en la landing)

```bash
cd C:\Users\Torso\Segovia_landing
git pull
npm ci
npm run build
```

`build` usa base `/` y NO pone `noindex` (a diferencia de `build:staging`, que
es el de GitHub Pages). Verificar en `dist/`:

```bash
# el index no tiene noindex
grep -c noindex dist/index.html        -> 0
# el sitemap apunta al dominio del estudio
grep -c estudiosegoviayasoc dist/sitemap.xml
```

## 2. Antes de subir: copia de lo que hay

El `.htaccess` afecta a **todo** lo que cuelgue de esa carpeta. Antes de tocar
nada:

1. cPanel → **File Manager** → entrar a `public_html`.
2. Seleccionar todo el contenido → **Compress** → `backup-public_html-<fecha>.zip`.
3. Mover el zip **fuera** de `public_html` (por ejemplo a `backups/`), o
   descargarlo. Si queda adentro, se sirve por HTTP.

## 3. Subir

1. Comprimir el contenido de `dist/` (no la carpeta: el contenido).
2. cPanel → **File Manager** → `public_html` (o la carpeta del dominio).
3. **Upload** del zip y **Extract** ahi mismo.
4. Subir `cpanel/.htaccess` a `public_html/.htaccess` (reemplaza el que haya).
5. Si habia un `index.html` viejo, que quede pisado por el nuevo.

## 4. Verificar

- `https://<dominio>/` carga y redirige a https.
- Recargar **una vez** en `https://<dominio>/blog/despidos-indemnizacion`:
  tiene que dar 200 (sin el `.htaccess` daria 404).
- `https://<dominio>/robots.txt` **sin** `noindex`.
- `https://<dominio>/sitemap.xml` con las 13 URLs al dominio del estudio.

## 5. Lo que NO se hace

- No cambiar los NS ni el correo.
- No subir `node_modules`, `.git` ni `dist/` completo si ya hay un sitio andando:
  se sube el contenido.
- **No probar en un subdirectorio** (`public_html/prueba`): el build usa base
  `/`, asi que ahi se veria SIN estilos ni rutas. Si se quiere probar antes,
  va en un **subdominio de prueba**; si no, se sube directo con la copia del
  paso 2 hecha.

## Pendiente de Lisandro

- Listar las cuentas de correo del cPanel antes de subir (paso 0).
- Confirmar el dominio y la carpeta exacta en `public_html`.
