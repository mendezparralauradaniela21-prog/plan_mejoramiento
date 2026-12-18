const app = document.getElementById('app');
const toastEl = document.getElementById('toast');
let toastTimer;

function notify(msg, isError = false) {
  toastEl.textContent = msg;
  toastEl.className = isError ? 'toast error' : 'toast';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 3200);
}

async function api(url, opts = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...opts
  });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Error en la solicitud');
  return data;
}

/* =========================================================
   Utilidades
   ========================================================= */
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
const iniciales = (n = '') => n.trim().split(/\s+/).slice(0, 2).map((p) => p[0] || '').join('').toUpperCase();
const capitalizar = (t) => t.charAt(0).toUpperCase() + t.slice(1);

const pad = (n) => String(n).padStart(2, '0');
const aISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const hoyISO = () => aISO(new Date());
function aFecha(iso) {
  const [a, m, d] = String(iso).split('-').map(Number);
  return new Date(a, m - 1, d);
}
const diasHasta = (iso) => Math.round((aFecha(iso) - aFecha(hoyISO())) / 86400000);
const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sept', 'oct', 'nov', 'dic'];
function fechaCorta(iso) {
  if (!iso) return '—';
  const d = aFecha(iso);
  return `<span class="fecha">${d.getDate()} ${MESES[d.getMonth()]} ${d.getFullYear()}</span>`;
}

/* =========================================================
   Iconos de línea (buscador y flecha de las tarjetas)
   ========================================================= */
const LUPA = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M20 20l-4.2-4.2" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
const FLECHA = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* =========================================================
   Piezas de interfaz reutilizables
   ========================================================= */
const ESTADOS = {
  DISPONIBLE: ['Disponible', 'lila'],
  PRESTADO: ['Prestado', 'rosa'],
  ACTIVO: ['Activo', 'lila'],
  INACTIVO: ['Inactivo', 'gris'],
  DEVUELTO: ['Devuelto', 'lila']
};

function estado(valor, tipo = '') {
  let [texto, tono] = ESTADOS[valor] || [valor, 'gris'];
  if (tipo === 'prestamo' && valor === 'ACTIVO') { texto = 'En préstamo'; tono = 'rosa'; }
  return `<span class="estado ${tono}"><i></i>${esc(texto)}</span>`;
}

function vencimiento(dias) {
  if (dias < 0) return `<span class="estado alerta"><i></i>Vencido hace ${plural(-dias, 'día', 'días')}</span>`;
  if (dias === 0) return '<span class="estado rosa"><i></i>Vence hoy</span>';
  if (dias === 1) return '<span class="estado rosa"><i></i>Vence mañana</span>';
  return `<span class="estado ${dias <= 7 ? 'rosa' : 'lila'}"><i></i>En ${dias} días</span>`;
}

const persona = (nombre, i = 0) =>
  `<span class="persona"><span class="avatar mini ${i % 2 ? 'rosa' : ''}">${esc(iniciales(nombre))}</span>${esc(nombre)}</span>`;

const cabecera = (titulo, desc) => `
  <div class="page-head">
    <h1 class="titulo">${titulo}</h1>
    <p>${desc}</p>
  </div>`;

const cabezaTarjeta = (titulo, sub, id = '') => `
  <div class="card-head">
    <h3 ${id ? `id="${id}"` : ''}>${titulo}</h3><p>${sub}</p>
  </div>`;

const filaVacia = (columnas, texto) => `<tr><td colspan="${columnas}" class="celda-vacia">${texto}</td></tr>`;

const vacio = (titulo, texto) => `
  <div class="vacio"><b>${titulo}</b><span>${texto}</span></div>`;

function pintar(html) {
  app.innerHTML = html;
  app.classList.remove('entrar');
  void app.offsetWidth;
  app.classList.add('entrar');
}

const seguro = (promesa) => promesa.catch((e) => notify(e.message, true));

/* =========================================================
   Navegación
   ========================================================= */
const VISTAS = {
  inicio: renderInicio,
  libros: () => renderCrud('libros'),
  revistas: () => renderCrud('revistas'),
  usuarios: () => renderCrud('usuarios'),
  prestamos: renderPrestamos,
  devoluciones: renderDevoluciones,
  historial: () => renderHistorial()
};

async function render(sec) {
  document.querySelectorAll('.nav-btn').forEach((b) => {
    const activo = b.dataset.go === sec;
    b.classList.toggle('active', activo);
    if (activo) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
  });
  try {
    await (VISTAS[sec] || renderInicio)();
    window.scrollTo(0, 0);
  } catch (e) {
    notify(e.message, true);
  }
}

document.addEventListener('click', (e) => {
  const destino = e.target.closest('[data-go]');
  if (destino) {
    e.preventDefault();
    render(destino.dataset.go);
  }
});

/* =========================================================
   Inicio: panel de control
   ========================================================= */
function ultimosMeses(historial, n) {
  const hoy = new Date();
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(hoy.getFullYear(), hoy.getMonth() - (n - 1 - i), 1);
    const clave = `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
    return {
      corto: d.toLocaleDateString('es-CO', { month: 'short' }).replace('.', ''),
      largo: d.toLocaleDateString('es-CO', { month: 'long', year: 'numeric' }),
      total: historial.filter((p) => String(p.fechaPrestamo || '').startsWith(clave)).length
    };
  });
}

function graficoMeses(meses) {
  const max = Math.max(...meses.map((m) => m.total));
  const tope = max <= 4 ? 4 : Math.ceil(max / 4) * 4;
  const resumen = meses.map((m) => `${m.largo}: ${m.total}`).join(', ');
  return `
    <div class="grafico" role="img" aria-label="Préstamos por mes. ${esc(resumen)}">
      <div class="grafico-eje"><span>${tope}</span><span>${tope / 2}</span><span>0</span></div>
      <div class="grafico-area">
        <span class="grafico-guia" style="bottom:50%"></span>
        <span class="grafico-guia" style="bottom:100%"></span>
        ${meses.map((m, i) => `
          <div class="barra-col" data-tip="${esc(`${plural(m.total, 'préstamo', 'préstamos')} en ${m.largo}`)}">
            ${i === meses.length - 1 ? `<span class="barra-valor">${m.total}</span>` : ''}
            <span class="barra" style="height:${(m.total / tope) * 100}%"></span>
          </div>`).join('')}
        ${max === 0 ? '<p class="grafico-vacio">Aún no hay préstamos en estos meses.</p>' : ''}
      </div>
      <div></div>
      <div class="grafico-meses">${meses.map((m) => `<span>${esc(m.corto)}</span>`).join('')}</div>
    </div>`;
}

const medidor = (etiqueta, disponibles, total) => `
  <div>
    <div class="medidor-top"><span>${etiqueta}</span><span>${disponibles} de ${total} disponibles</span></div>
    <div class="pista"><span style="width:${total ? (disponibles / total) * 100 : 0}%"></span></div>
  </div>`;

async function renderInicio() {
  const [res, activos, historial, libros, revistas] = await Promise.all([
    api('/api/dashboard'),
    api('/api/prestamos/activos'),
    api('/api/prestamos/historial'),
    api('/api/libros'),
    api('/api/revistas')
  ]);

  const pendientes = activos
    .map((p) => ({ ...p, dias: diasHasta(p.fechaPrevistaDevolucion) }))
    .sort((a, b) => a.dias - b.dias);
  const vencidos = pendientes.filter((p) => p.dias < 0).length;
  const estaSemana = pendientes.filter((p) => p.dias >= 0 && p.dias <= 7).length;

  const libDisp = libros.filter((l) => l.estado === 'DISPONIBLE').length;
  const revDisp = revistas.filter((r) => r.estado === 'DISPONIBLE').length;
  const total = libros.length + revistas.length;
  const disponibles = libDisp + revDisp;
  const prestados = total - disponibles;
  const pctDisp = total ? Math.round((disponibles / total) * 100) : 0;

  const recientes = [...historial]
    .sort((a, b) => String(b.fechaPrestamo).localeCompare(String(a.fechaPrestamo)) || b.id - a.id)
    .slice(0, 5);

  let mensaje;
  if (vencidos) {
    mensaje = `Tienes <b>${plural(vencidos, 'préstamo vencido', 'préstamos vencidos')}</b> y <b>${estaSemana}</b> por devolver esta semana.`;
  } else if (activos.length) {
    mensaje = `Hay <b>${plural(activos.length, 'préstamo activo', 'préstamos activos')}</b> y ninguno está vencido. ¡Todo en orden!`;
  } else {
    mensaje = 'No hay préstamos activos en este momento. Es un buen día para recomendar un libro.';
  }

  const kpis = [
    { go: 'libros', fondo: 'lila', label: 'Libros', num: res.totalLibros, desc: plural(libDisp, 'disponible', 'disponibles') },
    { go: 'revistas', fondo: 'rosa', label: 'Revistas', num: res.totalRevistas, desc: plural(revDisp, 'disponible', 'disponibles') },
    { go: 'usuarios', fondo: 'lila', label: 'Usuarios activos', num: res.usuariosActivos, desc: 'Lectores habilitados' },
    { go: 'prestamos', fondo: 'rosa', label: 'Préstamos activos', num: res.prestamosActivos, desc: vencidos ? plural(vencidos, 'vencido', 'vencidos') : 'Ninguno vencido' }
  ];

  pintar(`
    <section class="saludo">
      <div class="saludo-texto">
        <h1 class="titulo">¡Hola de nuevo!</h1>
        <p>${mensaje}</p>
        <div class="acciones">
          <button class="btn" type="button" data-go="prestamos">Nuevo préstamo</button>
          <button class="btn sec" type="button" data-go="devoluciones">Registrar devolución</button>
        </div>
      </div>
    </section>

    <div class="kpis">
      ${kpis.map((k) => `
        <button class="kpi-card ${k.fondo}" type="button" data-go="${k.go}">
          <span class="kpi-cuerpo">
            <span class="kpi-label">${k.label}</span>
            <span class="kpi-num">${k.num}</span>
            <span class="kpi-linea"></span>
            <span class="kpi-desc">${k.desc}</span>
          </span>
          <span class="kpi-flecha">${FLECHA}</span>
        </button>`).join('')}
    </div>

    <div class="panel-fila">
      <section class="card">
        <div class="card-titulo"><h3>Préstamos por mes</h3><span class="contador">Últimos 6 meses</span></div>
        ${graficoMeses(ultimosMeses(historial, 6))}
      </section>
      <section class="card">
        <div class="card-titulo"><h3>Estado del catálogo</h3><span class="contador">${plural(total, 'material', 'materiales')}</span></div>
        <div class="cifra"><span class="cifra-num">${pctDisp}%</span><span class="cifra-txt">del catálogo está disponible hoy</span></div>
        <div class="segmentos" role="img" aria-label="${disponibles} disponibles y ${prestados} prestados">
          ${total
            ? `${disponibles ? `<span class="seg disp" style="flex:${disponibles}"></span>` : ''}${prestados ? `<span class="seg pres" style="flex:${prestados}"></span>` : ''}`
            : '<span class="seg vacio"></span>'}
        </div>
        <ul class="leyenda">
          <li><i class="punto disp"></i>Disponibles <b>${disponibles}</b></li>
          <li><i class="punto pres"></i>Prestados <b>${prestados}</b></li>
        </ul>
        <div class="medidores">
          ${medidor('Libros', libDisp, libros.length)}
          ${medidor('Revistas', revDisp, revistas.length)}
        </div>
      </section>
    </div>

    <div class="panel-fila">
      <section class="card">
        <div class="card-titulo"><h3>Préstamos recientes</h3><button class="link" type="button" data-go="historial">Ver historial</button></div>
        <div class="tabla-wrap">
          <table>
            <thead><tr><th>Usuario</th><th>Material</th><th>Préstamo</th><th>Devolución prevista</th><th>Estado</th></tr></thead>
            <tbody>
              ${recientes.map((p, i) => `<tr>
                <td>${persona(p.usuario.nombreCompleto, i)}</td>
                <td>${esc(p.material.titulo)}</td>
                <td>${fechaCorta(p.fechaPrestamo)}</td>
                <td>${fechaCorta(p.fechaPrevistaDevolucion)}</td>
                <td>${estado(p.estado, 'prestamo')}</td>
              </tr>`).join('') || filaVacia(5, 'Todavía no hay préstamos registrados.')}
            </tbody>
          </table>
        </div>
      </section>
      <section class="card">
        <div class="card-titulo"><h3>Por devolver</h3><button class="link" type="button" data-go="devoluciones">Ver todo</button></div>
        ${pendientes.length
          ? `<ul class="pendientes">${pendientes.slice(0, 5).map((p, i) => `
              <li>
                <span class="avatar ${i % 2 ? 'rosa' : ''}">${esc(iniciales(p.usuario.nombreCompleto))}</span>
                <span class="pend-info"><b>${esc(p.usuario.nombreCompleto)}</b><span>${esc(p.material.titulo)}</span></span>
                ${vencimiento(p.dias)}
              </li>`).join('')}</ul>`
          : vacio('Nada pendiente', 'Cuando prestes un material aparecerá aquí.')}
      </section>
    </div>`);
}

/* =========================================================
   Libros, revistas y usuarios (mismo patrón de formulario + tabla)
   ========================================================= */
const CRUD = {
  libros: {
    titulo: 'Libros',
    desc: 'Registra, busca y actualiza los libros del catálogo.',
    nombre: 'libro', articulo: 'este', genero: 'o',
    endpoint: '/api/libros',
    buscar: 'Buscar por título, autor o categoría',
    campos: [
      { id: 'titulo', label: 'Título', ph: 'Cien años de soledad' },
      { id: 'autor', label: 'Autor', ph: 'Gabriel García Márquez' },
      { id: 'categoria', label: 'Categoría', ph: 'Realismo mágico' },
      { id: 'anioPublicacion', label: 'Año', tipo: 'number', ph: '1967', numero: true }
    ],
    columnas: [
      ['Título', (x) => `<b>${esc(x.titulo)}</b>`],
      ['Autor', (x) => esc(x.autor)],
      ['Categoría', (x) => esc(x.categoria)],
      ['Año', (x) => esc(x.anioPublicacion)]
    ]
  },
  revistas: {
    titulo: 'Revistas',
    desc: 'Administra las revistas y sus ediciones.',
    nombre: 'revista', articulo: 'esta', genero: 'a',
    endpoint: '/api/revistas',
    buscar: 'Buscar revista',
    campos: [
      { id: 'titulo', label: 'Título', ph: 'National Geographic' },
      { id: 'editorial', label: 'Editorial', ph: 'RBA Revistas' },
      { id: 'edicion', label: 'Edición', ph: 'Ed. 412' },
      { id: 'fechaPublicacion', label: 'Fecha de publicación', tipo: 'date' }
    ],
    columnas: [
      ['Título', (x) => `<b>${esc(x.titulo)}</b>`],
      ['Editorial', (x) => esc(x.editorial)],
      ['Edición', (x) => esc(x.edicion)],
      ['Fecha', (x) => fechaCorta(x.fechaPublicacion)]
    ]
  },
  usuarios: {
    titulo: 'Usuarios',
    desc: 'Lectores registrados en la biblioteca.',
    nombre: 'usuario', articulo: 'este', genero: 'o',
    endpoint: '/api/usuarios',
    buscar: 'Buscar por nombre o documento',
    campos: [
      { id: 'numeroIdentificacion', label: 'Identificación', ph: '1012345678' },
      { id: 'nombreCompleto', label: 'Nombre completo', ph: 'Camila Rojas' },
      { id: 'correo', label: 'Correo', tipo: 'email', ph: 'camila@correo.co' },
      { id: 'telefono', label: 'Teléfono', ph: '3004518821' }
    ],
    columnas: [
      ['Documento', (x) => esc(x.numeroIdentificacion)],
      ['Nombre', (x) => persona(x.nombreCompleto, x.id)],
      ['Correo', (x) => esc(x.correo)],
      ['Teléfono', (x) => esc(x.telefono)]
    ]
  }
};
const cache = {};

async function renderCrud(clave, q = '') {
  const c = CRUD[clave];
  const items = await api(c.endpoint + (q ? `?q=${encodeURIComponent(q)}` : ''));
  cache[clave] = items;
  const Nombre = capitalizar(c.nombre);

  pintar(`
    ${cabecera(c.titulo, c.desc)}
    <section class="card">
      ${cabezaTarjeta(`Registrar ${c.nombre}`, 'Completa los datos y guarda los cambios.', 'formTitulo')}
      <form id="formCrud" class="form-grid">
        <input type="hidden" id="campoId" />
        ${c.campos.map((f) => `
          <label class="campo"><span>${f.label}</span>
            <input id="f_${f.id}" type="${f.tipo || 'text'}" ${f.ph ? `placeholder="${f.ph}"` : ''} required />
          </label>`).join('')}
        <div class="form-acciones">
          <button class="btn" type="submit">Guardar</button>
          <button class="btn sec hidden" type="button" id="btnCancelar">Cancelar</button>
        </div>
      </form>
    </section>
    <section class="card">
      <div class="toolbar">
        <label class="buscador">${LUPA}<input id="q" type="search" placeholder="${c.buscar}" value="${esc(q)}" aria-label="${c.buscar}" /></label>
        <button class="btn sec" id="btnBuscar" type="button">Buscar</button>
        <span class="contador">${plural(items.length, c.nombre, `${c.nombre}s`)}</span>
      </div>
      <div class="tabla-wrap">
        <table>
          <thead><tr><th>ID</th>${c.columnas.map(([t]) => `<th>${t}</th>`).join('')}<th>Estado</th><th>Acciones</th></tr></thead>
          <tbody>
            ${items.map((x) => `<tr>
              <td class="id">#${x.id}</td>
              ${c.columnas.map(([, celda]) => `<td>${celda(x)}</td>`).join('')}
              <td>${estado(x.estado)}</td>
              <td><div class="acciones-tabla">
                <button class="btn sec peq" type="button" onclick="editarItem('${clave}', ${x.id})">Editar</button>
                ${clave === 'usuarios'
                  ? `<button class="btn sec peq" type="button" onclick="cambiarEstadoUsuario(${x.id}, '${x.estado === 'ACTIVO' ? 'INACTIVO' : 'ACTIVO'}')">${x.estado === 'ACTIVO' ? 'Desactivar' : 'Activar'}</button>`
                  : ''}
                <button class="btn rosa peq" type="button" onclick="eliminarItem('${clave}', ${x.id})">Eliminar</button>
              </div></td>
            </tr>`).join('') || filaVacia(c.columnas.length + 3, q ? 'No encontramos resultados para esa búsqueda.' : `Aún no hay ${c.nombre}s registrad${c.genero}s.`)}
          </tbody>
        </table>
      </div>
    </section>`);

  const buscar = () => seguro(renderCrud(clave, document.getElementById('q').value.trim()));
  document.getElementById('btnBuscar').onclick = buscar;
  document.getElementById('q').onkeydown = (e) => { if (e.key === 'Enter') buscar(); };
  document.getElementById('btnCancelar').onclick = () => salirEdicion(clave);
  document.getElementById('formCrud').onsubmit = async (e) => {
    e.preventDefault();
    const id = document.getElementById('campoId').value;
    const body = {};
    c.campos.forEach((f) => {
      const valor = document.getElementById(`f_${f.id}`).value;
      body[f.id] = f.numero ? Number(valor) : valor;
    });
    try {
      await api(id ? `${c.endpoint}/${id}` : c.endpoint, { method: id ? 'PUT' : 'POST', body: JSON.stringify(body) });
      notify(`${Nombre} ${id ? 'actualizad' : 'registrad'}${c.genero}`);
      await renderCrud(clave);
    } catch (err) { notify(err.message, true); }
  };
}

function salirEdicion(clave) {
  document.getElementById('formCrud').reset();
  document.getElementById('campoId').value = '';
  document.getElementById('formTitulo').textContent = `Registrar ${CRUD[clave].nombre}`;
  document.getElementById('btnCancelar').classList.add('hidden');
}

window.editarItem = (clave, id) => {
  const c = CRUD[clave];
  const x = (cache[clave] || []).find((i) => i.id === id);
  if (!x) return;
  document.getElementById('campoId').value = x.id;
  c.campos.forEach((f) => { document.getElementById(`f_${f.id}`).value = x[f.id] ?? ''; });
  document.getElementById('formTitulo').textContent = `Editar ${c.nombre}`;
  document.getElementById('btnCancelar').classList.remove('hidden');
  document.getElementById('formCrud').closest('.card').scrollIntoView({ behavior: 'smooth', block: 'start' });
  document.getElementById(`f_${c.campos[0].id}`).focus({ preventScroll: true });
};

window.eliminarItem = async (clave, id) => {
  const c = CRUD[clave];
  if (!confirm(`¿Eliminar ${c.articulo} ${c.nombre}?`)) return;
  try {
    await api(`${c.endpoint}/${id}`, { method: 'DELETE' });
    notify(`${capitalizar(c.nombre)} eliminad${c.genero}`);
    await renderCrud(clave);
  } catch (e) { notify(e.message, true); }
};

window.cambiarEstadoUsuario = async (id, estadoNuevo) => {
  try {
    await api(`/api/usuarios/${id}/estado`, { method: 'PATCH', body: JSON.stringify({ estado: estadoNuevo }) });
    notify('Estado actualizado');
    await renderCrud('usuarios');
  } catch (e) { notify(e.message, true); }
};

/* =========================================================
   Préstamos
   ========================================================= */
async function renderPrestamos() {
  const [usuarios, libros, revistas, activos] = await Promise.all([
    api('/api/usuarios'), api('/api/libros'), api('/api/revistas'), api('/api/prestamos/activos')
  ]);
  const materiales = [
    ...libros.map((l) => ({ ...l, tipo: 'Libro' })),
    ...revistas.map((r) => ({ ...r, tipo: 'Revista' }))
  ].filter((m) => m.estado === 'DISPONIBLE');
  const lista = activos
    .map((p) => ({ ...p, dias: diasHasta(p.fechaPrevistaDevolucion) }))
    .sort((a, b) => a.dias - b.dias);

  pintar(`
    ${cabecera('Préstamos', 'Presta libros y revistas a los lectores activos.')}
    <section class="card">
      ${cabezaTarjeta('Nuevo préstamo', `${plural(materiales.length, 'material disponible', 'materiales disponibles')} para prestar.`)}
      <form id="fPrestamo" class="form-grid">
        <label class="campo"><span>Lector</span>
          <select id="pUsuario" required>
            <option value="">Selecciona un lector</option>
            ${usuarios.filter((u) => u.estado === 'ACTIVO').map((u) => `<option value="${u.id}">${esc(u.nombreCompleto)} (${esc(u.numeroIdentificacion)})</option>`).join('')}
          </select>
        </label>
        <label class="campo"><span>Material</span>
          <select id="pMaterial" required>
            <option value="">Selecciona un material</option>
            ${materiales.map((m) => `<option value="${m.id}">${m.tipo} · ${esc(m.titulo)}</option>`).join('')}
          </select>
        </label>
        <label class="campo"><span>Fecha de préstamo</span><input id="pFecha" type="date" value="${hoyISO()}" required /></label>
        <label class="campo"><span>Devolución prevista</span><input id="pPrevista" type="date" required /></label>
        <div class="form-acciones"><button class="btn" type="submit">Registrar préstamo</button></div>
      </form>
    </section>
    <section class="card">
      <div class="card-titulo"><h3>Préstamos activos</h3><span class="contador">${plural(lista.length, 'préstamo', 'préstamos')}</span></div>
      <div class="tabla-wrap">
        <table>
          <thead><tr><th>ID</th><th>Usuario</th><th>Material</th><th>Préstamo</th><th>Devolución prevista</th><th>Vencimiento</th></tr></thead>
          <tbody>
            ${lista.map((p, i) => `<tr>
              <td class="id">#${p.id}</td>
              <td>${persona(p.usuario.nombreCompleto, i)}</td>
              <td>${esc(p.material.titulo)}</td>
              <td>${fechaCorta(p.fechaPrestamo)}</td>
              <td>${fechaCorta(p.fechaPrevistaDevolucion)}</td>
              <td>${vencimiento(p.dias)}</td>
            </tr>`).join('') || filaVacia(6, 'No hay préstamos activos.')}
          </tbody>
        </table>
      </div>
    </section>`);

  document.getElementById('fPrestamo').onsubmit = async (e) => {
    e.preventDefault();
    const body = {
      usuarioId: Number(document.getElementById('pUsuario').value),
      materialId: Number(document.getElementById('pMaterial').value),
      fechaPrestamo: document.getElementById('pFecha').value,
      fechaPrevistaDevolucion: document.getElementById('pPrevista').value
    };
    try {
      await api('/api/prestamos', { method: 'POST', body: JSON.stringify(body) });
      notify('Préstamo registrado');
      await renderPrestamos();
    } catch (err) { notify(err.message, true); }
  };
}

/* =========================================================
   Devoluciones
   ========================================================= */
async function renderDevoluciones() {
  const activos = await api('/api/prestamos/activos');
  const lista = activos
    .map((p) => ({ ...p, dias: diasHasta(p.fechaPrevistaDevolucion) }))
    .sort((a, b) => a.dias - b.dias);

  pintar(`
    ${cabecera('Devoluciones', 'Registra la entrega de los materiales prestados. Los vencidos aparecen primero.')}
    <section class="card">
      <div class="card-titulo"><h3>Pendientes de devolución</h3><span class="contador">${plural(lista.length, 'préstamo', 'préstamos')}</span></div>
      <div class="tabla-wrap">
        <table>
          <thead><tr><th>ID</th><th>Usuario</th><th>Material</th><th>Préstamo</th><th>Devolución prevista</th><th>Vencimiento</th><th>Acción</th></tr></thead>
          <tbody>
            ${lista.map((p, i) => `<tr>
              <td class="id">#${p.id}</td>
              <td>${persona(p.usuario.nombreCompleto, i)}</td>
              <td>${esc(p.material.titulo)}</td>
              <td>${fechaCorta(p.fechaPrestamo)}</td>
              <td>${fechaCorta(p.fechaPrevistaDevolucion)}</td>
              <td>${vencimiento(p.dias)}</td>
              <td><button class="btn peq" type="button" onclick="devolver(${p.id})">Registrar devolución</button></td>
            </tr>`).join('') || filaVacia(7, 'No hay préstamos pendientes de devolución.')}
          </tbody>
        </table>
      </div>
    </section>`);
}

window.devolver = async (id) => {
  try {
    await api(`/api/prestamos/${id}/devolver`, { method: 'PATCH', body: JSON.stringify({ fechaRealDevolucion: hoyISO() }) });
    notify('Devolución registrada');
    await renderDevoluciones();
  } catch (e) { notify(e.message, true); }
};

/* =========================================================
   Historial
   ========================================================= */
const FILTROS = [['TODOS', 'Todos'], ['ACTIVO', 'En préstamo'], ['DEVUELTO', 'Devueltos']];

async function renderHistorial(filtro = 'TODOS') {
  const hist = await api('/api/prestamos/historial');
  const lista = [...hist]
    .sort((a, b) => b.id - a.id)
    .filter((p) => filtro === 'TODOS' || p.estado === filtro);

  pintar(`
    ${cabecera('Historial', 'Todos los préstamos registrados, del más reciente al más antiguo.')}
    <section class="card">
      <div class="toolbar">
        <div class="filtros" role="group" aria-label="Filtrar por estado">
          ${FILTROS.map(([valor, texto]) => `<button type="button" class="filtro ${valor === filtro ? 'activo' : ''}" aria-pressed="${valor === filtro}" onclick="filtrarHistorial('${valor}')">${texto}</button>`).join('')}
        </div>
        <span class="contador">${plural(lista.length, 'préstamo', 'préstamos')}</span>
      </div>
      <div class="tabla-wrap">
        <table>
          <thead><tr><th>ID</th><th>Usuario</th><th>Material</th><th>Préstamo</th><th>Prevista</th><th>Real</th><th>Estado</th></tr></thead>
          <tbody>
            ${lista.map((p, i) => `<tr>
              <td class="id">#${p.id}</td>
              <td>${persona(p.usuario.nombreCompleto, i)}</td>
              <td>${esc(p.material.titulo)}</td>
              <td>${fechaCorta(p.fechaPrestamo)}</td>
              <td>${fechaCorta(p.fechaPrevistaDevolucion)}</td>
              <td>${fechaCorta(p.fechaRealDevolucion)}</td>
              <td>${estado(p.estado, 'prestamo')}</td>
            </tr>`).join('') || filaVacia(7, 'No hay préstamos con este filtro.')}
          </tbody>
        </table>
      </div>
    </section>`);
}

window.filtrarHistorial = (filtro) => seguro(renderHistorial(filtro));

/* =========================================================
   Arranque
   ========================================================= */
document.getElementById('fechaHoy').textContent = capitalizar(
  new Date().toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' })
);
render('inicio');
