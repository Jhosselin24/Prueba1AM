import { Routes } from '@angular/router';

export const routes: Routes = [

  // 🔐 AUTH
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.page').then(m => m.LoginPage)
  },

  {
    path: 'register',
    loadComponent: () =>
      import('./pages/register/register.page').then(m => m.RegisterPage)
  },

  // 📱 TABS (CORRECTO IONIC STANDALONE)
  {
    path: 'tabs',
    loadComponent: () =>
      import('./pages/tabs/tabs.page').then(m => m.TabsPage),
    children: [

      {
        path: 'home',
        loadComponent: () =>
          import('./pages/home/home.page').then(m => m.HomePage)
      },

      {
        path: 'catalogo',
        loadComponent: () =>
          import('./pages/catalogo/catalogo.page').then(m => m.CatalogoPage)
      },

      {
        path: 'camera',
        loadComponent: () =>
          import('./pages/camera/camera.page').then(m => m.CameraPage)
      },

      {
        path: 'perfil',
        loadComponent: () =>
          import('./pages/perfil/perfil.page').then(m => m.PerfilPage)
      },

      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
      }

    ]
  },

  // 📄 DETALLE
  {
    path: 'detalle/:id',
    loadComponent: () =>
      import('./pages/detalle/detalle.page').then(m => m.DetallePage)
  },

  // 🚨 FALLBACK
  {
    path: '**',
    redirectTo: 'login'
  }

];