# MOI$T G4NG - Login Page

Página de autenticación moderna y responsive para MOI$T G4NG.

## 🚀 Características

- **Diseño Moderno**: Interfaz elegante con animaciones fluidas y gradientes dinámicos
- **Totalmente Responsive**: Optimizado para desktop, tablet y móviles
- **Formularios Múltiples**: Login, registro y recuperación de contraseña
- **Validación en Tiempo Real**: Validación de email y contraseña mientras escribes
- **Animaciones Suaves**: Transiciones y micro-interacciones profesionales
- **Accesibilidad**: Cumple con estándares WCAG y navegación por teclado
- **Dark Mode**: Diseño optimizado para modo oscuro
- **Performance**: Optimizado para carga rápida

## 🛠️ Tecnologías

- **HTML5**: Semántico y accesible
- **CSS3**: Flexbox, Grid, Animaciones CSS, Backdrop Filter
- **JavaScript ES6+**: Vanilla JS con funcionalidades modernas
- **Fuentes**: Google Fonts (Inter)
- **Iconos**: Font Awesome 6

## 📦 Instalación y Despliegue

### Para Desarrollo Local

1. Clona el repositorio:
```bash
git clone https://github.com/moistg4ng/login.git
cd login
```

2. Instala dependencias:
```bash
npm install
```

3. Inicia el servidor de desarrollo:
```bash
npm run dev
```

4. Abre tu navegador en `http://localhost:3000`

### Despliegue en Railway

1. **Prepara tu repositorio**:
   - Sube los archivos a tu repositorio de GitHub
   - Asegúrate que el `package.json` esté en la raíz

2. **Configura Railway**:
   - Ve a [railway.app](https://railway.app)
   - Conecta tu cuenta de GitHub
   - Selecciona el repositorio del proyecto

3. **Configura el despliegue**:
   - Railway detectará automáticamente que es un sitio estático
   - El comando de inicio será: `npm start`
   - El puerto se configurará automáticamente

4. **Variables de Entorno (Opcional)**:
   ```
   NODE_ENV=production
   PORT=3000
   ```

5. **Despliega**:
   - Railway construirá y desplegará tu sitio automáticamente
   - Obtendrás una URL pública como `https://tu-app.railway.app`

### Despliegue en otras plataformas

#### Vercel
```bash
npm install -g vercel
vercel --prod
```

#### Netlify
- Arrastra los archivos al panel de Netlify
- O usa Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod --dir .
```

#### GitHub Pages
1. Ve a Settings > Pages en tu repositorio
2. Selecciona "Deploy from a branch"
3. Elige la rama `main` y carpeta `/root`

## 🎨 Personalización

### Cambiar Colores
Edita `styles.css` y modifica las variables principales:

```css
:root {
    --primary-color: #ff6b6b;
    --primary-dark: #ff3838;
    --bg-primary: #0a0a0a;
    --text-primary: #ffffff;
    --text-secondary: #a0a0a0;
}
```

### Modificar Logo
Reemplaza el texto en `index.html`:
```html
<div class="logo">
    <span class="logo-text">TU</span>
    <span class="logo-text accent">LOGO</span>
</div>
```

### Añadir Nuevo Formulario
1. Añade el HTML en `index.html`
2. Añade los estilos en `styles.css`
3. Añade el handler en `script.js`

## 🔧 Configuración Avanzada

### API Integration
Reemplaza las funciones `simulateApiCall()` en `script.js` con tus llamadas API reales:

```javascript
async function loginUser(credentials) {
    const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials)
    });
    return response.json();
}
```

### Personalizar Validaciones
Modifica las funciones de validación en `script.js`:

```javascript
function validatePassword(password) {
    // Requerimientos personalizados
    const hasUpperCase = /[A-Z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*]/.test(password);
    
    return password.length >= 8 && hasUpperCase && hasNumbers && hasSpecialChar;
}
```

## 📱 Responsive Breakpoints

- **Mobile**: < 480px
- **Tablet**: 481px - 768px  
- **Desktop**: > 768px

## 🌐 Navegación por Teclado

- `Tab`: Navegar entre campos
- `Enter`: Enviar formulario
- `Escape`: Cerrar modal
- `Ctrl + Tab`: Cambiar entre formularios

## 🚀 Optimización de Performance

- **Lazy Loading**: Imágenes y recursos se cargan bajo demanda
- **Debouncing**: Eventos resize optimizados
- **Minificación**: CSS y JS listos para producción
- **Cache**: Estrategias de cache implementadas

## 🔒 Seguridad

- Validación de inputs en cliente y servidor
- Protección contra XSS
- Sanitización de datos
- HTTPS obligatorio en producción

## 🐛 Troubleshooting

### Problemas Comunes

**No funciona en Railway**:
- Verifica que `package.json` esté en la raíz
- Confirma el comando `npm start` está configurado
- Revisa los logs de despliegue en Railway

**Estilos no cargan**:
- Verifica las rutas a los archivos CSS
- Confirma que el servidor sirva archivos estáticos
- Revisa la consola del navegador para errores

**JavaScript no funciona**:
- Verifica que el script esté al final del body
- Revisa errores en la consola del navegador
- Confirma que no haya conflictos con otros scripts

## 📄 Licencia

MIT License - Puedes usar este proyecto para fines comerciales y personales.

## 🤝 Contribuciones

1. Fork el proyecto
2. Crea una feature branch (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Añadir nueva funcionalidad'`)
4. Push a la branch (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📞 Soporte

Para soporte técnico:
- Email: support@moistg4ng.com
- Discord: [MOI$T G4NG Discord](https://discord.gg/moistg4ng)
- Issues: [GitHub Issues](https://github.com/moistg4ng/login/issues)

---

**Hecho con ❤️ por MOI$T G4NG**
