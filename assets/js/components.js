/* ============================================================
   Tail Builder — Component Registry (Tailwind CSS)
   ============================================================ */

const COMPONENTS = [
  {
    category: 'Layout',
    icon: 'bi-grid',
    items: [
      {
        id: 'container',
        label: 'Container',
        icon: 'bi-layout-three-columns',
        tag: 'div',
        defaultClasses: 'max-w-7xl mx-auto px-4 py-3',
        isContainer: true,
      },
      {
        id: 'section',
        label: 'Section',
        icon: 'bi-layout-text-window',
        tag: 'section',
        defaultClasses: 'py-16',
        isContainer: true,
      },
      {
        id: 'flex-row',
        label: 'Flex Row',
        icon: 'bi-layout-three-columns',
        tag: 'div',
        defaultClasses: 'flex flex-wrap gap-4',
        isContainer: true,
      },
      {
        id: 'grid-2',
        label: 'Grid 2 cols',
        icon: 'bi-layout-sidebar',
        tag: 'div',
        defaultClasses: 'grid grid-cols-1 md:grid-cols-2 gap-6',
        isContainer: true,
      },
      {
        id: 'grid-3',
        label: 'Grid 3 cols',
        icon: 'bi-layout-sidebar',
        tag: 'div',
        defaultClasses: 'grid grid-cols-1 md:grid-cols-3 gap-6',
        isContainer: true,
      },
      {
        id: 'grid-4',
        label: 'Grid 4 cols',
        icon: 'bi-layout-sidebar',
        tag: 'div',
        defaultClasses: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6',
        isContainer: true,
      },
      {
        id: 'div',
        label: 'Div',
        icon: 'bi-square',
        tag: 'div',
        defaultClasses: 'p-4',
        isContainer: true,
      },
    ]
  },
  {
    category: 'Secciones',
    icon: 'bi-layout-text-window-reverse',
    items: [
      {
        id: 'hero',
        label: 'Hero',
        icon: 'bi-stars',
        isPrebuilt: true,
        template: `<section class="py-24 text-center text-white" style="background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%); min-height: 480px; display:flex; align-items:center;">
  <div class="max-w-4xl mx-auto px-4 w-full">
    <h1 class="text-5xl font-bold mb-4 leading-tight">Título Principal</h1>
    <p class="text-xl mb-8 text-indigo-100">Descripción atractiva de tu producto o servicio.<br>Convierte visitantes en clientes.</p>
    <div class="flex flex-wrap gap-4 justify-center">
      <a href="#" class="px-8 py-3 bg-white text-indigo-700 font-semibold rounded-lg hover:bg-indigo-50 transition">Comenzar ahora</a>
      <a href="#" class="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-indigo-700 transition">Saber más</a>
    </div>
  </div>
</section>`,
      },
      {
        id: 'features-3',
        label: 'Features 3col',
        icon: 'bi-grid-3x2-gap',
        isPrebuilt: true,
        template: `<section class="py-16 bg-gray-50">
  <div class="max-w-6xl mx-auto px-4">
    <h2 class="text-3xl font-bold text-center mb-12 text-gray-900">Nuestras Características</h2>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div class="text-center p-6">
        <div class="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <i class="bi bi-lightning-charge-fill text-indigo-600 text-2xl"></i>
        </div>
        <h4 class="text-xl font-bold mb-2">Rápido</h4>
        <p class="text-gray-500">Optimizado para máximo rendimiento y velocidad.</p>
      </div>
      <div class="text-center p-6">
        <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <i class="bi bi-shield-fill-check text-green-600 text-2xl"></i>
        </div>
        <h4 class="text-xl font-bold mb-2">Seguro</h4>
        <p class="text-gray-500">Protección avanzada para tus datos.</p>
      </div>
      <div class="text-center p-6">
        <div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <i class="bi bi-heart-fill text-red-500 text-2xl"></i>
        </div>
        <h4 class="text-xl font-bold mb-2">Fácil de usar</h4>
        <p class="text-gray-500">Interfaz intuitiva para todos.</p>
      </div>
    </div>
  </div>
</section>`,
      },
      {
        id: 'features-4',
        label: 'Features 4col',
        icon: 'bi-grid-3x2-gap-fill',
        isPrebuilt: true,
        template: `<section class="py-16">
  <div class="max-w-6xl mx-auto px-4">
    <div class="text-center mb-12">
      <h2 class="text-3xl font-bold text-gray-900">¿Por qué elegirnos?</h2>
      <p class="text-gray-500 mt-2 text-lg">Todo lo que necesitas en un solo lugar.</p>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
        <i class="bi bi-lightning-charge-fill text-indigo-500 text-4xl mb-4 block"></i>
        <h5 class="font-bold text-lg mb-2">Rápido</h5>
        <p class="text-gray-500 text-sm">Rendimiento optimizado para la mejor experiencia.</p>
      </div>
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
        <i class="bi bi-shield-fill-check text-green-500 text-4xl mb-4 block"></i>
        <h5 class="font-bold text-lg mb-2">Seguro</h5>
        <p class="text-gray-500 text-sm">Protección de datos de nivel empresarial.</p>
      </div>
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
        <i class="bi bi-phone-fill text-yellow-500 text-4xl mb-4 block"></i>
        <h5 class="font-bold text-lg mb-2">Responsive</h5>
        <p class="text-gray-500 text-sm">Diseño adaptado a cualquier dispositivo.</p>
      </div>
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
        <i class="bi bi-headset text-blue-500 text-4xl mb-4 block"></i>
        <h5 class="font-bold text-lg mb-2">Soporte 24/7</h5>
        <p class="text-gray-500 text-sm">Equipo disponible en todo momento.</p>
      </div>
    </div>
  </div>
</section>`,
      },
      {
        id: 'cta',
        label: 'CTA',
        icon: 'bi-megaphone',
        isPrebuilt: true,
        template: `<section class="py-16 bg-indigo-600 text-white text-center">
  <div class="max-w-3xl mx-auto px-4">
    <h2 class="text-3xl font-bold mb-4">¿Listo para comenzar?</h2>
    <p class="text-indigo-100 text-lg mb-8">Únete a miles de usuarios que ya confían en nosotros.</p>
    <a href="#" class="inline-block px-8 py-3 bg-white text-indigo-700 font-semibold rounded-lg hover:bg-indigo-50 transition">Regístrate gratis</a>
  </div>
</section>`,
      },
      {
        id: 'price-table',
        label: 'Price Table',
        icon: 'bi-tags-fill',
        isPrebuilt: true,
        template: `<section class="py-16 bg-gray-50">
  <div class="max-w-5xl mx-auto px-4">
    <div class="text-center mb-12">
      <h2 class="text-3xl font-bold text-gray-900">Planes y Precios</h2>
      <p class="text-gray-500 mt-2 text-lg">Elige el plan perfecto para tu negocio.</p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 flex flex-col">
        <h5 class="font-bold text-xl mb-1">Básico</h5>
        <p class="text-gray-400 text-sm mb-4">Para empezar</p>
        <div class="text-5xl font-bold mb-1">$9</div>
        <p class="text-gray-400 text-sm mb-6">/ mes</p>
        <ul class="space-y-2 mb-8 flex-1">
          <li class="flex items-center gap-2"><i class="bi bi-check-circle-fill text-green-500"></i> 5 proyectos</li>
          <li class="flex items-center gap-2"><i class="bi bi-check-circle-fill text-green-500"></i> 10 GB almacenamiento</li>
          <li class="flex items-center gap-2"><i class="bi bi-check-circle-fill text-green-500"></i> Soporte por email</li>
          <li class="flex items-center gap-2 text-gray-400"><i class="bi bi-x-circle-fill"></i> API access</li>
        </ul>
        <a href="#" class="block text-center px-4 py-2 border-2 border-indigo-600 text-indigo-600 rounded-lg font-semibold hover:bg-indigo-50 transition">Comenzar</a>
      </div>
      <div class="bg-indigo-600 rounded-2xl shadow-lg p-8 flex flex-col text-white relative">
        <span class="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-yellow-400 text-yellow-900 text-xs font-bold rounded-full">Más popular</span>
        <h5 class="font-bold text-xl mb-1">Pro</h5>
        <p class="text-indigo-200 text-sm mb-4">Para equipos en crecimiento</p>
        <div class="text-5xl font-bold mb-1">$29</div>
        <p class="text-indigo-200 text-sm mb-6">/ mes</p>
        <ul class="space-y-2 mb-8 flex-1">
          <li class="flex items-center gap-2"><i class="bi bi-check-circle-fill text-indigo-200"></i> Proyectos ilimitados</li>
          <li class="flex items-center gap-2"><i class="bi bi-check-circle-fill text-indigo-200"></i> 100 GB almacenamiento</li>
          <li class="flex items-center gap-2"><i class="bi bi-check-circle-fill text-indigo-200"></i> Soporte prioritario</li>
          <li class="flex items-center gap-2"><i class="bi bi-check-circle-fill text-indigo-200"></i> API access</li>
        </ul>
        <a href="#" class="block text-center px-4 py-2 bg-white text-indigo-700 rounded-lg font-semibold hover:bg-indigo-50 transition">Comenzar</a>
      </div>
      <div class="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 flex flex-col">
        <h5 class="font-bold text-xl mb-1">Enterprise</h5>
        <p class="text-gray-400 text-sm mb-4">Para grandes organizaciones</p>
        <div class="text-5xl font-bold mb-1">$99</div>
        <p class="text-gray-400 text-sm mb-6">/ mes</p>
        <ul class="space-y-2 mb-8 flex-1">
          <li class="flex items-center gap-2"><i class="bi bi-check-circle-fill text-green-500"></i> Proyectos ilimitados</li>
          <li class="flex items-center gap-2"><i class="bi bi-check-circle-fill text-green-500"></i> 1 TB almacenamiento</li>
          <li class="flex items-center gap-2"><i class="bi bi-check-circle-fill text-green-500"></i> Soporte 24/7 dedicado</li>
          <li class="flex items-center gap-2"><i class="bi bi-check-circle-fill text-green-500"></i> API access + Reportes</li>
        </ul>
        <a href="#" class="block text-center px-4 py-2 border-2 border-gray-900 text-gray-900 rounded-lg font-semibold hover:bg-gray-50 transition">Contactar ventas</a>
      </div>
    </div>
  </div>
</section>`,
      },
      {
        id: 'contact-form',
        label: 'Contact Form',
        icon: 'bi-envelope-paper-fill',
        isPrebuilt: true,
        template: `<section class="py-16">
  <div class="max-w-5xl mx-auto px-4">
    <div class="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
      <div class="lg:col-span-2">
        <h2 class="text-3xl font-bold text-gray-900 mb-3">Contáctanos</h2>
        <p class="text-gray-500 mb-6">¿Tienes alguna pregunta? Escríbenos y te responderemos en menos de 24 horas.</p>
        <ul class="space-y-4">
          <li class="flex items-center gap-3">
            <div class="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center shrink-0">
              <i class="bi bi-geo-alt-fill text-indigo-600"></i>
            </div>
            <div>
              <div class="font-semibold text-sm">Dirección</div>
              <div class="text-gray-500 text-sm">Calle Principal 123, Ciudad</div>
            </div>
          </li>
          <li class="flex items-center gap-3">
            <div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center shrink-0">
              <i class="bi bi-telephone-fill text-green-600"></i>
            </div>
            <div>
              <div class="font-semibold text-sm">Teléfono</div>
              <div class="text-gray-500 text-sm">+1 (555) 000-0000</div>
            </div>
          </li>
          <li class="flex items-center gap-3">
            <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
              <i class="bi bi-envelope-fill text-blue-600"></i>
            </div>
            <div>
              <div class="font-semibold text-sm">Email</div>
              <div class="text-gray-500 text-sm">hola@mimarca.com</div>
            </div>
          </li>
        </ul>
      </div>
      <div class="lg:col-span-3 bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <form>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label class="block text-sm font-semibold mb-1">Nombre</label>
              <input type="text" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500" placeholder="Tu nombre">
            </div>
            <div>
              <label class="block text-sm font-semibold mb-1">Apellido</label>
              <input type="text" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500" placeholder="Tu apellido">
            </div>
          </div>
          <div class="mb-4">
            <label class="block text-sm font-semibold mb-1">Correo electrónico</label>
            <input type="email" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500" placeholder="tu@email.com">
          </div>
          <div class="mb-4">
            <label class="block text-sm font-semibold mb-1">Mensaje</label>
            <textarea class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500" rows="5" placeholder="Escribe tu mensaje aquí..."></textarea>
          </div>
          <button type="submit" class="px-6 py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition">
            <i class="bi bi-send-fill mr-2"></i>Enviar mensaje
          </button>
        </form>
      </div>
    </div>
  </div>
</section>`,
      },
      {
        id: 'gallery',
        label: 'Gallery',
        icon: 'bi-grid-3x3-gap-fill',
        isPrebuilt: true,
        template: `<section class="py-16">
  <div class="max-w-6xl mx-auto px-4">
    <div class="text-center mb-12">
      <h2 class="text-3xl font-bold text-gray-900">Galería</h2>
      <p class="text-gray-500 mt-2 text-lg">Una muestra de nuestros mejores trabajos.</p>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <div class="overflow-hidden rounded-xl shadow-sm"><img src="https://picsum.photos/800/600?random=10" class="w-full h-56 object-cover hover:scale-105 transition-transform duration-300" alt="Foto 1"></div>
      <div class="overflow-hidden rounded-xl shadow-sm"><img src="https://picsum.photos/800/600?random=20" class="w-full h-56 object-cover hover:scale-105 transition-transform duration-300" alt="Foto 2"></div>
      <div class="overflow-hidden rounded-xl shadow-sm"><img src="https://picsum.photos/800/600?random=30" class="w-full h-56 object-cover hover:scale-105 transition-transform duration-300" alt="Foto 3"></div>
      <div class="overflow-hidden rounded-xl shadow-sm"><img src="https://picsum.photos/800/600?random=40" class="w-full h-44 object-cover hover:scale-105 transition-transform duration-300" alt="Foto 4"></div>
      <div class="overflow-hidden rounded-xl shadow-sm"><img src="https://picsum.photos/800/600?random=50" class="w-full h-44 object-cover hover:scale-105 transition-transform duration-300" alt="Foto 5"></div>
      <div class="overflow-hidden rounded-xl shadow-sm"><img src="https://picsum.photos/800/600?random=60" class="w-full h-44 object-cover hover:scale-105 transition-transform duration-300" alt="Foto 6"></div>
    </div>
    <div class="text-center mt-8">
      <a href="#" class="inline-block px-6 py-2 border-2 border-indigo-600 text-indigo-600 rounded-lg font-semibold hover:bg-indigo-50 transition">Ver toda la galería</a>
    </div>
  </div>
</section>`,
      },
      {
        id: 'footer',
        label: 'Footer',
        icon: 'bi-layout-sidebar-inset-reverse',
        isPrebuilt: true,
        template: `<footer class="bg-gray-900 text-white py-16">
  <div class="max-w-6xl mx-auto px-4">
    <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
      <div class="md:col-span-2">
        <h5 class="text-xl font-bold mb-3">MiMarca</h5>
        <p class="text-gray-400 text-sm leading-relaxed">Descripción breve de tu empresa o proyecto y lo que te hace especial.</p>
      </div>
      <div>
        <h6 class="font-semibold mb-4">Empresa</h6>
        <ul class="space-y-2 text-gray-400 text-sm">
          <li><a href="#" class="hover:text-white transition">Nosotros</a></li>
          <li><a href="#" class="hover:text-white transition">Equipo</a></li>
          <li><a href="#" class="hover:text-white transition">Blog</a></li>
        </ul>
      </div>
      <div>
        <h6 class="font-semibold mb-4">Soporte</h6>
        <ul class="space-y-2 text-gray-400 text-sm">
          <li><a href="#" class="hover:text-white transition">Ayuda</a></li>
          <li><a href="#" class="hover:text-white transition">Contacto</a></li>
          <li><a href="#" class="hover:text-white transition">FAQ</a></li>
        </ul>
      </div>
    </div>
    <div class="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
      <p class="text-gray-500 text-sm">© 2026 MiMarca. Todos los derechos reservados.</p>
      <div class="flex gap-3">
        <a href="#" class="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-indigo-600 transition"><i class="bi bi-twitter-x text-sm"></i></a>
        <a href="#" class="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-indigo-600 transition"><i class="bi bi-instagram text-sm"></i></a>
        <a href="#" class="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-indigo-600 transition"><i class="bi bi-linkedin text-sm"></i></a>
      </div>
    </div>
  </div>
</footer>`,
      },
    ]
  },
  {
    category: 'Navegación',
    icon: 'bi-menu-button-wide',
    items: [
      {
        id: 'navbar-dark',
        label: 'Navbar Dark',
        icon: 'bi-menu-button-wide-fill',
        isPrebuilt: true,
        template: `<nav class="bg-gray-900 text-white" x-data="{ open: false }">
  <div class="max-w-6xl mx-auto px-4">
    <div class="flex items-center justify-between h-16">
      <a href="#" class="text-xl font-bold text-white">MiMarca</a>
      <div class="hidden md:flex items-center gap-6">
        <a href="#" class="text-gray-300 hover:text-white text-sm transition">Inicio</a>
        <a href="#" class="text-gray-300 hover:text-white text-sm transition">Nosotros</a>
        <a href="#" class="text-gray-300 hover:text-white text-sm transition">Servicios</a>
        <a href="#" class="text-gray-300 hover:text-white text-sm transition">Contacto</a>
        <a href="#" class="px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition">Empezar</a>
      </div>
      <button @click="open = !open" class="md:hidden text-gray-300 hover:text-white">
        <i class="bi bi-list text-2xl"></i>
      </button>
    </div>
    <div x-show="open" class="md:hidden pb-4 space-y-2">
      <a href="#" class="block text-gray-300 hover:text-white py-1 text-sm">Inicio</a>
      <a href="#" class="block text-gray-300 hover:text-white py-1 text-sm">Nosotros</a>
      <a href="#" class="block text-gray-300 hover:text-white py-1 text-sm">Servicios</a>
      <a href="#" class="block text-gray-300 hover:text-white py-1 text-sm">Contacto</a>
      <a href="#" class="inline-block px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg mt-2">Empezar</a>
    </div>
  </div>
</nav>`,
      },
      {
        id: 'navbar-light',
        label: 'Navbar Light',
        icon: 'bi-menu-button-wide',
        isPrebuilt: true,
        template: `<nav class="bg-white border-b border-gray-200 shadow-sm" x-data="{ open: false }">
  <div class="max-w-6xl mx-auto px-4">
    <div class="flex items-center justify-between h-16">
      <a href="#" class="text-xl font-bold text-indigo-600">MiMarca</a>
      <div class="hidden md:flex items-center gap-6">
        <a href="#" class="text-gray-600 hover:text-indigo-600 text-sm transition">Inicio</a>
        <a href="#" class="text-gray-600 hover:text-indigo-600 text-sm transition">Nosotros</a>
        <a href="#" class="text-gray-600 hover:text-indigo-600 text-sm transition">Servicios</a>
        <a href="#" class="px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition">Contactar</a>
      </div>
      <button @click="open = !open" class="md:hidden text-gray-500 hover:text-indigo-600">
        <i class="bi bi-list text-2xl"></i>
      </button>
    </div>
    <div x-show="open" class="md:hidden pb-4 space-y-2">
      <a href="#" class="block text-gray-600 hover:text-indigo-600 py-1 text-sm">Inicio</a>
      <a href="#" class="block text-gray-600 hover:text-indigo-600 py-1 text-sm">Nosotros</a>
      <a href="#" class="block text-gray-600 hover:text-indigo-600 py-1 text-sm">Servicios</a>
      <a href="#" class="inline-block px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg mt-2">Contactar</a>
    </div>
  </div>
</nav>`,
      },
      {
        id: 'breadcrumb',
        label: 'Breadcrumb',
        icon: 'bi-chevron-right',
        isPrebuilt: true,
        template: `<nav class="flex py-3 px-4 text-sm text-gray-500">
  <a href="#" class="hover:text-indigo-600 transition">Inicio</a>
  <span class="mx-2 text-gray-400"><i class="bi bi-chevron-right"></i></span>
  <a href="#" class="hover:text-indigo-600 transition">Categoría</a>
  <span class="mx-2 text-gray-400"><i class="bi bi-chevron-right"></i></span>
  <span class="text-gray-900 font-medium">Página actual</span>
</nav>`,
      },
      {
        id: 'pagination',
        label: 'Pagination',
        icon: 'bi-123',
        isPrebuilt: true,
        template: `<nav class="flex justify-center gap-1 py-4">
  <a href="#" class="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 text-sm cursor-not-allowed">‹</a>
  <a href="#" class="w-9 h-9 flex items-center justify-center rounded-lg bg-indigo-600 text-white text-sm font-semibold">1</a>
  <a href="#" class="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 text-sm">2</a>
  <a href="#" class="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 text-sm">3</a>
  <a href="#" class="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 text-sm">›</a>
</nav>`,
      },
    ]
  },
  {
    category: 'Tipografía',
    icon: 'bi-type',
    items: [
      {
        id: 'h1',
        label: 'Heading 1',
        icon: 'bi-type-h1',
        tag: 'h1',
        defaultContent: 'Título Principal',
        defaultClasses: 'text-5xl font-bold text-gray-900',
      },
      {
        id: 'h2',
        label: 'Heading 2',
        icon: 'bi-type-h2',
        tag: 'h2',
        defaultContent: 'Título Secundario',
        defaultClasses: 'text-3xl font-bold text-gray-900',
      },
      {
        id: 'h3',
        label: 'Heading 3',
        icon: 'bi-type-h3',
        tag: 'h3',
        defaultContent: 'Título Terciario',
        defaultClasses: 'text-2xl font-semibold text-gray-900',
      },
      {
        id: 'h4',
        label: 'Heading 4',
        icon: 'bi-type-h4',
        tag: 'h4',
        defaultContent: 'Subtítulo',
        defaultClasses: 'text-xl font-semibold text-gray-800',
      },
      {
        id: 'paragraph',
        label: 'Párrafo',
        icon: 'bi-text-paragraph',
        tag: 'p',
        defaultContent: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
        defaultClasses: 'text-gray-600 leading-relaxed',
      },
      {
        id: 'lead',
        label: 'Lead',
        icon: 'bi-text-paragraph',
        tag: 'p',
        defaultContent: 'Texto de introducción destacado con tamaño mayor.',
        defaultClasses: 'text-xl text-gray-600 leading-relaxed',
      },
      {
        id: 'blockquote',
        label: 'Blockquote',
        icon: 'bi-chat-quote',
        tag: 'blockquote',
        defaultContent: 'Una cita importante que quieres destacar.',
        defaultClasses: 'border-l-4 border-indigo-500 pl-4 italic text-gray-600 my-4',
      },
      {
        id: 'code-inline',
        label: 'Code',
        icon: 'bi-code',
        tag: 'code',
        defaultContent: 'console.log("hello world")',
        defaultClasses: 'bg-gray-100 text-indigo-700 px-2 py-0.5 rounded text-sm font-mono',
      },
      {
        id: 'link',
        label: 'Link',
        icon: 'bi-link-45deg',
        tag: 'a',
        defaultContent: 'Enlace',
        defaultClasses: 'text-indigo-600 hover:text-indigo-800 underline',
        attrs: { href: '#' },
      },
      {
        id: 'hr',
        label: 'Divisor',
        icon: 'bi-dash-lg',
        tag: 'hr',
        defaultClasses: 'border-gray-200 my-6',
        isSelfClosing: true,
      },
    ]
  },
  {
    category: 'Botones',
    icon: 'bi-hand-index',
    items: [
      {
        id: 'btn-primary',
        label: 'Primary',
        icon: 'bi-square-fill',
        tag: 'button',
        defaultContent: 'Button Primary',
        defaultClasses: 'px-5 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition',
        attrs: { type: 'button' },
      },
      {
        id: 'btn-secondary',
        label: 'Secondary',
        icon: 'bi-square-fill',
        tag: 'button',
        defaultContent: 'Button Secondary',
        defaultClasses: 'px-5 py-2 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-700 transition',
        attrs: { type: 'button' },
      },
      {
        id: 'btn-success',
        label: 'Success',
        icon: 'bi-square-fill',
        tag: 'button',
        defaultContent: 'Button Success',
        defaultClasses: 'px-5 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition',
        attrs: { type: 'button' },
      },
      {
        id: 'btn-outline',
        label: 'Outline',
        icon: 'bi-square',
        tag: 'button',
        defaultContent: 'Button Outline',
        defaultClasses: 'px-5 py-2 border-2 border-indigo-600 text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition',
        attrs: { type: 'button' },
      },
      {
        id: 'btn-link',
        label: 'Link Button',
        icon: 'bi-link',
        tag: 'a',
        defaultContent: 'Link',
        defaultClasses: 'text-indigo-600 hover:text-indigo-800 font-semibold underline-offset-2 hover:underline transition',
        attrs: { href: '#' },
      },
    ]
  },
  {
    category: 'Tarjetas',
    icon: 'bi-card-text',
    items: [
      {
        id: 'card',
        label: 'Card',
        icon: 'bi-card-text',
        isPrebuilt: true,
        template: `<div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
  <h5 class="font-bold text-lg mb-2">Título de la Tarjeta</h5>
  <p class="text-gray-500 mb-4">Contenido de ejemplo para esta tarjeta con Tailwind CSS.</p>
  <a href="#" class="px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition">Ir a algún lugar</a>
</div>`,
      },
      {
        id: 'card-img',
        label: 'Card + Img',
        icon: 'bi-card-image',
        isPrebuilt: true,
        template: `<div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
  <img src="https://picsum.photos/400/200" class="w-full h-48 object-cover" alt="Card image">
  <div class="p-6">
    <h5 class="font-bold text-lg mb-2">Título de la Tarjeta</h5>
    <p class="text-gray-500 mb-4">Descripción de la tarjeta con imagen de cabecera.</p>
    <a href="#" class="px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition">Ver más</a>
  </div>
</div>`,
      },
      {
        id: 'card-horizontal',
        label: 'Card Horizontal',
        icon: 'bi-card-heading',
        isPrebuilt: true,
        template: `<div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col sm:flex-row">
  <img src="https://picsum.photos/200/300" class="w-full sm:w-48 h-48 sm:h-auto object-cover" alt="Image">
  <div class="p-6 flex flex-col justify-center">
    <h5 class="font-bold text-lg mb-2">Tarjeta Horizontal</h5>
    <p class="text-gray-500 mb-4">Tarjeta con imagen a la izquierda y contenido a la derecha.</p>
    <a href="#" class="self-start px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition">Leer más</a>
  </div>
</div>`,
      },
    ]
  },
  {
    category: 'Alertas',
    icon: 'bi-exclamation-circle',
    items: [
      {
        id: 'alert-info',
        label: 'Alert Info',
        icon: 'bi-info-circle',
        tag: 'div',
        defaultContent: '<i class="bi bi-info-circle-fill mr-2"></i> Mensaje informativo. <a href="#" class="font-semibold underline">Más detalles</a>',
        defaultClasses: 'flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-800 px-4 py-3 rounded-lg',
        attrs: { role: 'alert' },
        rawContent: true,
      },
      {
        id: 'alert-success',
        label: 'Alert Success',
        icon: 'bi-check-circle',
        tag: 'div',
        defaultContent: '<i class="bi bi-check-circle-fill mr-2"></i> ¡Operación realizada con éxito!',
        defaultClasses: 'flex items-center gap-2 bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg',
        attrs: { role: 'alert' },
        rawContent: true,
      },
      {
        id: 'alert-danger',
        label: 'Alert Danger',
        icon: 'bi-x-circle',
        tag: 'div',
        defaultContent: '<i class="bi bi-x-circle-fill mr-2"></i> Ha ocurrido un error. Por favor inténtalo nuevamente.',
        defaultClasses: 'flex items-center gap-2 bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg',
        attrs: { role: 'alert' },
        rawContent: true,
      },
      {
        id: 'alert-warning',
        label: 'Alert Warning',
        icon: 'bi-exclamation-triangle',
        tag: 'div',
        defaultContent: '<i class="bi bi-exclamation-triangle-fill mr-2"></i> Advertencia: revisa los datos antes de continuar.',
        defaultClasses: 'flex items-center gap-2 bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-3 rounded-lg',
        attrs: { role: 'alert' },
        rawContent: true,
      },
    ]
  },
  {
    category: 'Formularios',
    icon: 'bi-ui-checks',
    items: [
      {
        id: 'form-input',
        label: 'Input',
        icon: 'bi-input-cursor-text',
        isPrebuilt: true,
        template: `<div class="mb-4">
  <label class="block text-sm font-semibold text-gray-700 mb-1">Etiqueta</label>
  <input type="text" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" placeholder="Escribe aquí...">
</div>`,
      },
      {
        id: 'form-email',
        label: 'Email',
        icon: 'bi-envelope',
        isPrebuilt: true,
        template: `<div class="mb-4">
  <label class="block text-sm font-semibold text-gray-700 mb-1">Correo electrónico</label>
  <input type="email" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" placeholder="tu@email.com">
</div>`,
      },
      {
        id: 'form-textarea',
        label: 'Textarea',
        icon: 'bi-textarea-t',
        isPrebuilt: true,
        template: `<div class="mb-4">
  <label class="block text-sm font-semibold text-gray-700 mb-1">Mensaje</label>
  <textarea class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" rows="4" placeholder="Escribe tu mensaje..."></textarea>
</div>`,
      },
      {
        id: 'form-select',
        label: 'Select',
        icon: 'bi-menu-button',
        isPrebuilt: true,
        template: `<div class="mb-4">
  <label class="block text-sm font-semibold text-gray-700 mb-1">Selecciona</label>
  <select class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500 bg-white">
    <option value="">Elige una opción...</option>
    <option value="1">Opción 1</option>
    <option value="2">Opción 2</option>
    <option value="3">Opción 3</option>
  </select>
</div>`,
      },
      {
        id: 'form-check',
        label: 'Checkbox',
        icon: 'bi-check-square',
        isPrebuilt: true,
        template: `<div class="flex items-center gap-2 mb-2">
  <input type="checkbox" id="check1" class="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500">
  <label for="check1" class="text-sm text-gray-700">Acepto los términos y condiciones</label>
</div>`,
      },
      {
        id: 'form-group',
        label: 'Form Group',
        icon: 'bi-ui-checks-grid',
        isPrebuilt: true,
        template: `<form class="p-6 bg-white border border-gray-200 rounded-xl shadow-sm">
  <div class="mb-4">
    <label class="block text-sm font-semibold text-gray-700 mb-1">Nombre completo</label>
    <input type="text" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500" placeholder="Tu nombre">
  </div>
  <div class="mb-4">
    <label class="block text-sm font-semibold text-gray-700 mb-1">Correo electrónico</label>
    <input type="email" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500" placeholder="tu@email.com">
  </div>
  <div class="mb-4">
    <label class="block text-sm font-semibold text-gray-700 mb-1">Mensaje</label>
    <textarea class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500" rows="4"></textarea>
  </div>
  <button type="submit" class="px-5 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition">Enviar</button>
</form>`,
      },
    ]
  },
  {
    category: 'Media',
    icon: 'bi-image',
    items: [
      {
        id: 'image',
        label: 'Imagen',
        icon: 'bi-image',
        tag: 'img',
        defaultClasses: 'w-full rounded-xl',
        attrs: { src: 'https://picsum.photos/800/400', alt: 'Imagen de ejemplo' },
        isSelfClosing: true,
      },
      {
        id: 'figure',
        label: 'Figure',
        icon: 'bi-image-alt',
        isPrebuilt: true,
        template: `<figure class="text-center">
  <img src="https://picsum.photos/400/300" class="rounded-xl mx-auto" alt="Figura">
  <figcaption class="text-gray-400 text-sm mt-2">Descripción de la imagen</figcaption>
</figure>`,
      },
      {
        id: 'iframe-video',
        label: 'Video Embed',
        icon: 'bi-play-circle',
        isPrebuilt: true,
        template: `<div class="relative w-full" style="padding-bottom:56.25%;">
  <iframe class="absolute inset-0 w-full h-full rounded-xl" src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="Video" allowfullscreen></iframe>
</div>`,
      },
    ]
  },
  {
    category: 'Listas & Tablas',
    icon: 'bi-list-ul',
    items: [
      {
        id: 'list-group',
        label: 'List Group',
        icon: 'bi-list-ul',
        isPrebuilt: true,
        template: `<ul class="divide-y divide-gray-100 border border-gray-200 rounded-xl overflow-hidden">
  <li class="flex justify-between items-center px-4 py-3 bg-white hover:bg-gray-50">
    Elemento 1 <span class="px-2 py-0.5 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-full">14</span>
  </li>
  <li class="flex justify-between items-center px-4 py-3 bg-white hover:bg-gray-50">
    Elemento 2 <span class="px-2 py-0.5 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-full">7</span>
  </li>
  <li class="flex justify-between items-center px-4 py-3 bg-white hover:bg-gray-50">
    Elemento 3 <span class="px-2 py-0.5 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-full">3</span>
  </li>
</ul>`,
      },
      {
        id: 'table',
        label: 'Tabla',
        icon: 'bi-table',
        isPrebuilt: true,
        template: `<div class="overflow-x-auto rounded-xl border border-gray-200">
  <table class="min-w-full divide-y divide-gray-200 text-sm">
    <thead class="bg-gray-900 text-white">
      <tr>
        <th class="px-4 py-3 text-left font-semibold">#</th>
        <th class="px-4 py-3 text-left font-semibold">Nombre</th>
        <th class="px-4 py-3 text-left font-semibold">Email</th>
        <th class="px-4 py-3 text-left font-semibold">Estado</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-gray-100 bg-white">
      <tr class="hover:bg-gray-50">
        <td class="px-4 py-3 text-gray-500">1</td>
        <td class="px-4 py-3 font-medium">Juan Pérez</td>
        <td class="px-4 py-3 text-gray-500">juan@email.com</td>
        <td class="px-4 py-3"><span class="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-semibold rounded-full">Activo</span></td>
      </tr>
      <tr class="hover:bg-gray-50">
        <td class="px-4 py-3 text-gray-500">2</td>
        <td class="px-4 py-3 font-medium">María García</td>
        <td class="px-4 py-3 text-gray-500">maria@email.com</td>
        <td class="px-4 py-3"><span class="px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs font-semibold rounded-full">Pendiente</span></td>
      </tr>
      <tr class="hover:bg-gray-50">
        <td class="px-4 py-3 text-gray-500">3</td>
        <td class="px-4 py-3 font-medium">Carlos López</td>
        <td class="px-4 py-3 text-gray-500">carlos@email.com</td>
        <td class="px-4 py-3"><span class="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-semibold rounded-full">Inactivo</span></td>
      </tr>
    </tbody>
  </table>
</div>`,
      },
    ]
  },
  {
    category: 'Componentes',
    icon: 'bi-puzzle',
    items: [
      {
        id: 'badge',
        label: 'Badge',
        icon: 'bi-bookmark-fill',
        tag: 'span',
        defaultContent: 'Nuevo',
        defaultClasses: 'inline-block px-2.5 py-0.5 bg-indigo-600 text-white text-xs font-semibold rounded-full',
      },
      {
        id: 'badge-pill',
        label: 'Badge Pill',
        icon: 'bi-bookmark',
        tag: 'span',
        defaultContent: '42',
        defaultClasses: 'inline-block px-2.5 py-0.5 bg-red-500 text-white text-xs font-bold rounded-full',
      },
      {
        id: 'spinner',
        label: 'Spinner',
        icon: 'bi-arrow-repeat',
        isPrebuilt: true,
        template: `<div class="flex items-center gap-2 text-indigo-600">
  <svg class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
  </svg>
  <span class="text-sm font-medium">Cargando...</span>
</div>`,
      },
      {
        id: 'progress',
        label: 'Progress',
        icon: 'bi-bar-chart-line',
        isPrebuilt: true,
        template: `<div class="mb-4">
  <div class="flex justify-between mb-1">
    <span class="text-sm font-semibold text-gray-700">Progreso</span>
    <span class="text-sm text-gray-500">75%</span>
  </div>
  <div class="w-full bg-gray-200 rounded-full h-2">
    <div class="bg-indigo-600 h-2 rounded-full" style="width: 75%"></div>
  </div>
</div>`,
      },
      {
        id: 'accordion',
        label: 'Accordion',
        icon: 'bi-chevron-bar-down',
        isPrebuilt: true,
        template: `<div class="border border-gray-200 rounded-xl overflow-hidden divide-y divide-gray-200" x-data="{ active: 0 }">
  <div>
    <button @click="active = active === 0 ? null : 0" class="w-full flex justify-between items-center px-5 py-4 text-left font-semibold text-gray-800 hover:bg-gray-50 transition">
      Pregunta uno
      <i class="bi bi-chevron-down transition-transform" :class="active === 0 ? 'rotate-180' : ''"></i>
    </button>
    <div x-show="active === 0" class="px-5 pb-4 text-gray-500 text-sm">Respuesta a la primera pregunta del acordeón.</div>
  </div>
  <div>
    <button @click="active = active === 1 ? null : 1" class="w-full flex justify-between items-center px-5 py-4 text-left font-semibold text-gray-800 hover:bg-gray-50 transition">
      Pregunta dos
      <i class="bi bi-chevron-down transition-transform" :class="active === 1 ? 'rotate-180' : ''"></i>
    </button>
    <div x-show="active === 1" class="px-5 pb-4 text-gray-500 text-sm">Respuesta a la segunda pregunta del acordeón.</div>
  </div>
  <div>
    <button @click="active = active === 2 ? null : 2" class="w-full flex justify-between items-center px-5 py-4 text-left font-semibold text-gray-800 hover:bg-gray-50 transition">
      Pregunta tres
      <i class="bi bi-chevron-down transition-transform" :class="active === 2 ? 'rotate-180' : ''"></i>
    </button>
    <div x-show="active === 2" class="px-5 pb-4 text-gray-500 text-sm">Respuesta a la tercera pregunta del acordeón.</div>
  </div>
</div>`,
      },
      {
        id: 'modal-trigger',
        label: 'Modal',
        icon: 'bi-window',
        isPrebuilt: true,
        template: `<div x-data="{ open: false }">
  <button @click="open = true" type="button" class="px-5 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition">
    Abrir Modal
  </button>
  <div x-show="open" class="fixed inset-0 z-50 flex items-center justify-center p-4" style="background:rgba(0,0,0,0.5);" @click.self="open = false">
    <div class="bg-white rounded-2xl shadow-xl w-full max-w-md">
      <div class="flex justify-between items-center px-6 py-4 border-b border-gray-100">
        <h5 class="font-bold text-lg">Título del Modal</h5>
        <button @click="open = false" class="text-gray-400 hover:text-gray-600 text-xl leading-none">&times;</button>
      </div>
      <div class="px-6 py-5 text-gray-600">Contenido del modal. Puedes poner cualquier contenido aquí.</div>
      <div class="flex justify-end gap-2 px-6 py-4 border-t border-gray-100">
        <button @click="open = false" type="button" class="px-4 py-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition text-sm">Cerrar</button>
        <button type="button" class="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-sm">Guardar</button>
      </div>
    </div>
  </div>
</div>`,
      },
      {
        id: 'tabs',
        label: 'Tabs',
        icon: 'bi-folder2',
        isPrebuilt: true,
        template: `<div x-data="{ tab: 'tab1' }">
  <div class="flex border-b border-gray-200 mb-4">
    <button @click="tab = 'tab1'" :class="tab === 'tab1' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-500 hover:text-gray-700'" class="px-5 py-3 text-sm font-semibold transition">Tab 1</button>
    <button @click="tab = 'tab2'" :class="tab === 'tab2' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-500 hover:text-gray-700'" class="px-5 py-3 text-sm font-semibold transition">Tab 2</button>
    <button @click="tab = 'tab3'" :class="tab === 'tab3' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-500 hover:text-gray-700'" class="px-5 py-3 text-sm font-semibold transition">Tab 3</button>
  </div>
  <div x-show="tab === 'tab1'" class="text-gray-600 text-sm">Contenido de la primera pestaña.</div>
  <div x-show="tab === 'tab2'" class="text-gray-600 text-sm">Contenido de la segunda pestaña.</div>
  <div x-show="tab === 'tab3'" class="text-gray-600 text-sm">Contenido de la tercera pestaña.</div>
</div>`,
      },
      {
        id: 'toast-demo',
        label: 'Toast',
        icon: 'bi-bell',
        isPrebuilt: true,
        template: `<div class="inline-flex bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden w-80">
  <div class="flex-1 px-4 py-3">
    <p class="font-semibold text-sm text-gray-800">Notificación</p>
    <p class="text-gray-500 text-sm mt-0.5">Mensaje de notificación emergente.</p>
  </div>
  <button class="px-3 text-gray-400 hover:text-gray-600 border-l border-gray-100 text-xl leading-none">&times;</button>
</div>`,
      },
    ]
  },
];

function findComponent(id) {
  for (const cat of COMPONENTS) {
    const found = cat.items.find(i => i.id === id);
    if (found) return found;
  }
  return null;
}
