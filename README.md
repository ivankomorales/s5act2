# Base 5.2 — Bootstrap y Animaciones en Angular 18

## Objetivo

Desarrollar una aplicación Angular que utilice **Bootstrap** para un diseño responsivo y **animaciones de Angular** para mejorar la experiencia de usuario.

---

## Tecnologías y conceptos aplicados

- Angular 18 (standalone components, `@if`, `@for`)
- Bootstrap 5 (grid, navbar, cards, utilidades)
- Angular Animations (`trigger`, `transition`, `style`, `animate`, `query`, `stagger`)
- Ruteo básico con transiciones de página

---

## Instalación y ejecución

```
npm install
npm start
```

### abrir en http://localhost:4200

## Integración de Bootstrap
Bootstrap se instaló por npm y se importó en src/styles.css:

```
@import "bootstrap/dist/css/bootstrap.min.css";
```
Ejemplo de uso en navbar:

```
<nav class="navbar navbar-expand-md navbar-dark bg-dark">
  <div class="container">
    <a class="navbar-brand" href="#">Base 5.2</a>
    <div class="ms-auto">
      <a class="btn btn-outline-light btn-sm me-2" routerLink="/">Inicio</a>
      <a class="btn btn-primary btn-sm" routerLink="/gallery">Galería</a>
    </div>
  </div>
</nav>
```
# Animaciones en Angular
## 1. Transiciones de página (app.ts)
```
animations: [
  trigger('routeAnim', [
    transition('* <=> *', [
      query(':enter, :leave', [
        style({ position: 'absolute', left: 0, top: 0, width: '100%' })
      ], { optional: true }),
      group([
        query(':leave', [
          animate('250ms ease', style({ opacity: 0, transform: 'translateY(6px)' }))
        ], { optional: true }),
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(-6px)' }),
          animate('300ms 80ms ease', style({ opacity: 1, transform: 'none' }))
        ], { optional: true })
      ])
    ])
  ])
]
```
## 2. Entrada escalonada en Home (home.ts)
```
trigger('listIn', [
  transition(':enter', [
    query('.feat', [
      style({ opacity: 0, transform: 'translateY(8px)' }),
      stagger(80, animate('300ms ease', style({ opacity: 1, transform: 'none' })))
    ])
  ])
])
```
## 3. Animación en Galería (gallery.ts)
```
trigger('gridIn', [
transition(':enter', [
query('.tile', [
style({ opacity: 0, transform: 'scale(0.95)' }),
stagger(50, animate('220ms ease', style({ opacity: 1, transform: 'scale(1)' })))
])
])
])
```
## Rutas
```
export const routes: Routes = [
{ path: '', loadComponent: () => import('./pages/home/home').then(m => m.HomeComponent) },
{ path: 'gallery', loadComponent: () => import('./pages/gallery/gallery').then(m => m.GalleryComponent) },
{ path: '**', redirectTo: '' }
];
```
## Resultado

Interfaz responsiva gracias a Bootstrap.

Transiciones suaves entre páginas.

Animación de entrada para cards y grid.

Proyecto limpio, standalone y documentado.

## Repositorio
https://github.com/ivankomorales/s5act2