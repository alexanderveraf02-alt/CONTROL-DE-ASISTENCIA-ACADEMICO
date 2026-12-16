const LOGO = 'data:image/jpeg;base64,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';
const COLEGIO = 'Unidad Educativa Fiscal Réplica Vicente Rocafuerte';
const encabezadoImpresion = () => `<div class="solo-impresion"><img src="${LOGO}" alt="" width="64" height="64"><strong>${COLEGIO}</strong></div>`;

const $ = (s, b = document) => b.querySelector(s);
const $$ = (s, b = document) => Array.from(b.querySelectorAll(s));
const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const raiz = $('#app');
const ROLES = { admin: 'Administrador', docente: 'Docente', estudiante: 'Estudiante' };
const MENUS = {
  admin: [['usuarios', 'Usuarios'], ['materias', 'Materias'], ['respaldo', 'Informes'], ['cuenta', 'Mi cuenta']],
  docente: [['asistencia', 'Asistencia'], ['lecciones', 'Lecciones y notas'], ['cuenta', 'Mi cuenta']],
  estudiante: [['resumen', 'Mi asistencia'], ['lecciones', 'Lecciones y notas'], ['boleta', 'Boleta final'], ['cuenta', 'Mi cuenta']]
};

let actual = null;
let vista = '';
const sel = { materia: '', fecha: '' };

const hoy = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};
const normalizar = t => t.trim().replace(/\s+/g, ' ').toUpperCase();
const porNombre = (a, b) => a.nombre.localeCompare(b.nombre, 'es');
const porCurso = (a, b) => a.curso.localeCompare(b.curso, 'es') || a.nombre.localeCompare(b.nombre, 'es');
const docenteDe = id => (Datos.e.usuarios.find(u => u.id === id) || { nombre: 'Sin asignar' }).nombre;

function cursosExistentes() {
  const todos = new Set();
  Datos.e.materias.forEach(m => { if (m.curso) todos.add(m.curso); });
  Datos.e.usuarios.forEach(u => { if (u.rol === 'estudiante' && u.curso) todos.add(u.curso); });
  return Array.from(todos).sort((a, b) => a.localeCompare(b, 'es'));
}

const listaCursosHtml = () => `<datalist id="listaCursos">${cursosExistentes().map(c => `<option value="${esc(c)}"></option>`).join('')}</datalist>`;
const fmt = n => (n == null ? '-' : n.toFixed(2));
const promedio = lista => {
  const v = lista.filter(n => n !== '' && n != null && !isNaN(n)).map(Number);
  return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
};

function avisar(texto, error) {
  const a = $('#aviso');
  a.textContent = texto;
  a.className = 'aviso visible' + (error ? ' error' : '');
  clearTimeout(avisar.t);
  avisar.t = setTimeout(() => { a.className = 'aviso'; }, 3200);
}

function materiasDe(u) {
  const todas = Datos.e.materias;
  if (u.rol === 'docente') return todas.filter(m => m.docenteId === u.id);
  if (u.rol === 'estudiante') return todas.filter(m => m.curso === u.curso);
  return todas;
}
const estudiantesDe = m => Datos.e.usuarios.filter(u => u.rol === 'estudiante' && u.curso === m.curso).sort(porNombre);
const nombreMateria = id => { const m = Datos.e.materias.find(x => x.id === id); return m ? m.nombre : '-'; };
const notasDe = (materiaId, estudianteId) =>
  Datos.e.lecciones
    .filter(l => l.materiaId === materiaId && l.notas && l.notas[estudianteId] != null)
    .map(l => l.notas[estudianteId]);

function estadoNota(p, completo) {
  if (p == null || !completo) return ['En curso', ''];
  if (p >= 7) return ['Aprobado', 'ok'];
  if (p >= 4) return ['Supletorio', 'just'];
  return ['Reprobado', 'mal'];
}

Datos.alError = mensaje => avisar(mensaje, true);

async function iniciar() {
  const u = await Datos.sesionActual();
  if (!u) return pantallaAcceso();
  entrar(u);
}

function entrar(u) {
  actual = u;
  vista = MENUS[u.rol][0][0];
  marco();
}

async function salir() {
  await Datos.salir();
  actual = null;
  pantallaAcceso();
}

async function pantallaAcceso() {
  raiz.innerHTML = '<p style="padding:1.2rem">Cargando...</p>';
  let primero = false;
  try {
    primero = !(await Datos.inicializado());
  } catch (err) {
    raiz.innerHTML = `<section class="tarjeta" style="margin:1rem"><p class="vacio">No se pudo conectar con Firebase. Revisa tu internet y que la base de datos esté creada.<br><small>${esc(err.message)}</small></p></section>`;
    return;
  }
  raiz.innerHTML = `<main class="acceso"><form id="formAcceso" class="tarjeta">
    <img class="logo-acceso" src="${LOGO}" alt="Logo de la Unidad Educativa Fiscal Réplica Vicente Rocafuerte" width="112" height="112">
    <h1>Control de Asistencia</h1>
    <p class="sub">${primero ? 'Primer uso: crea la cuenta del administrador.' : 'Ingresa con tu cédula y tu clave.'}</p>
    ${primero ? '<label>Nombre completo<input name="nombre" required></label>' : ''}
    <label>Cédula<input name="cedula" inputmode="numeric" pattern="[0-9]{6,13}" title="Solo números, de 6 a 13 dígitos" required></label>
    <label>Clave<input name="clave" type="password" minlength="6" required></label>
    ${primero ? '<label>Repetir clave<input name="clave2" type="password" minlength="6" required></label>' : ''}
    <button class="boton">${primero ? 'Crear administrador' : 'Ingresar'}</button>
  </form></main>`;

  $('#formAcceso').addEventListener('submit', async ev => {
    ev.preventDefault();
    const f = new FormData(ev.target);
    const cedula = f.get('cedula').trim();
    const clave = f.get('clave');
    try {
      if (primero) {
        if (clave !== f.get('clave2')) return avisar('Las claves no coinciden', true);
        entrar(await Datos.crearAdmin(f.get('nombre').trim(), cedula, clave));
      } else {
        entrar(await Datos.entrar(cedula, clave));
      }
    } catch (err) {
      avisar(err.message, true);
    }
  });
}

function marco() {
  const menu = MENUS[actual.rol].map(([k, t]) => `<button data-vista="${k}" class="${k === vista ? 'activo' : ''}">${t}</button>`).join('');
  raiz.innerHTML = `<header class="barra">
    <div class="marca"><img class="logo-barra" src="${LOGO}" alt="Logo del colegio" width="42" height="42"><div><strong>Control de Asistencia</strong><span>${esc(actual.nombre)} · ${ROLES[actual.rol]}</span></div></div>
    <button id="salir" class="boton claro">Salir</button></header>
    <nav class="menu">${menu}</nav><main id="contenido" class="contenido"></main>`;
  $('#salir').onclick = salir;
  $$('.menu button').forEach(b => b.onclick = async () => {
    vista = b.dataset.vista;
    await Datos.cargar().catch(() => {});
    marco();
  });
  VISTAS[vista]();
}

function sinDatos(texto) {
  $('#contenido').innerHTML = `<section class="tarjeta"><p class="vacio">${texto}</p></section>`;
}

let tipoUsuarios = 'estudiante';
const TIPOS = [['estudiante', 'Estudiantes'], ['docente', 'Docentes'], ['admin', 'Administradores']];
const SINGULAR = { estudiante: 'estudiante', docente: 'docente', admin: 'administrador' };

function vistaUsuarios() {
  const e = Datos.e;
  const deTipo = tipo => e.usuarios.filter(u => u.rol === tipo).sort(porNombre);
  const fila = (u, extra) => `<tr><td>${esc(u.nombre)}</td><td>${esc(u.cedula)}</td>${extra}
    <td class="acciones">${u.id !== actual.id ? `<button class="mini peligro" data-borrar="${u.id}">Borrar</button>` : ''}</td></tr>`;
  const tabla = (cols, filas) => filas.length
    ? `<div class="tabla"><table><thead><tr>${cols.map(c => `<th>${c}</th>`).join('')}<th></th></tr></thead><tbody>${filas.join('')}</tbody></table></div>`
    : '<p class="vacio">Todavía no hay registros.</p>';

  let lista = '';
  if (tipoUsuarios === 'estudiante') {
    const alumnos = deTipo('estudiante');
    const cursos = Array.from(new Set(alumnos.map(u => u.curso || 'SIN CURSO'))).sort((a, b) => a.localeCompare(b, 'es'));
    lista = cursos.length
      ? cursos.map(c => {
        const grupo = alumnos.filter(u => (u.curso || 'SIN CURSO') === c);
        return `<section class="tarjeta"><h2>Curso ${esc(c)} (${grupo.length})</h2>${tabla(['Nombre', 'Cédula'], grupo.map(u => fila(u, '')))}</section>`;
      }).join('')
      : '<section class="tarjeta"><p class="vacio">Todavía no hay estudiantes registrados.</p></section>';
  } else if (tipoUsuarios === 'docente') {
    const docentes = deTipo('docente');
    const dicta = u => e.materias.filter(m => m.docenteId === u.id).sort(porCurso).map(m => m.nombre + ' (' + m.curso + ')').join(', ') || '-';
    lista = `<section class="tarjeta"><h2>Docentes (${docentes.length})</h2>${tabla(['Nombre', 'Cédula', 'Materias que dicta'], docentes.map(u => fila(u, `<td>${esc(dicta(u))}</td>`)))}</section>`;
  } else {
    const admins = deTipo('admin');
    lista = `<section class="tarjeta"><h2>Administradores (${admins.length})</h2>${tabla(['Nombre', 'Cédula'], admins.map(u => fila(u, '')))}</section>`;
  }

  const tabs = TIPOS.map(([k, titulo]) => `<button data-tipo="${k}" class="${k === tipoUsuarios ? 'activo' : ''}">${titulo} (${deTipo(k).length})</button>`).join('');
  $('#contenido').innerHTML = `<nav class="menu" style="border:1px solid var(--borde);border-radius:12px;margin-bottom:1rem">${tabs}</nav>
    <section class="tarjeta"><h2>Nuevo ${SINGULAR[tipoUsuarios]}</h2>
    <form id="formUsuario" class="rejilla">
      <input type="hidden" name="rol" value="${tipoUsuarios}">
      <label>Cédula (será su usuario)<input name="cedula" inputmode="numeric" pattern="[0-9]{6,13}" required></label>
      <label>Clave inicial<input name="clave" minlength="6" required></label>
      <label class="ancho">Nombre completo<input name="nombre" required></label>
      ${tipoUsuarios === 'estudiante' ? `<label class="ancho">Curso<input name="curso" list="listaCursos" placeholder="Ej: 3RO BT A" autocomplete="off" required>${listaCursosHtml()}</label>` : ''}
      <div class="ancho"><button class="boton">Crear ${SINGULAR[tipoUsuarios]}</button></div>
    </form></section>
    ${lista}`;

  $$('[data-tipo]').forEach(b => b.onclick = () => {
    tipoUsuarios = b.dataset.tipo;
    vistaUsuarios();
  });

  const form = $('#formUsuario');
  form.addEventListener('submit', async ev => {
    ev.preventDefault();
    const f = new FormData(form);
    const rol = f.get('rol');
    const datos = {
      rol,
      cedula: f.get('cedula').trim(),
      nombre: f.get('nombre').trim(),
      clave: f.get('clave'),
      curso: rol === 'estudiante' ? normalizar(f.get('curso') || '') : ''
    };
    if (rol === 'estudiante' && !datos.curso) return avisar('Escribe el curso del estudiante', true);
    try {
      await Datos.crearUsuario(datos);
      avisar('Usuario creado');
      vistaUsuarios();
    } catch (err) {
      avisar(err.message, true);
    }
  });

  $$('[data-borrar]').forEach(b => b.onclick = () => {
    if (!confirm('¿Eliminar este usuario y sus registros?')) return;
    const id = b.dataset.borrar;
    const borrado = e.usuarios.find(u => u.id === id);
    if (borrado) Datos.borrarAcceso(borrado.cedula);
    e.usuarios = e.usuarios.filter(u => u.id !== id);
    e.asistencia = e.asistencia.filter(a => a.estudianteId !== id);
    e.lecciones.forEach(l => { if (l.notas) delete l.notas[id]; });
    e.materias.forEach(m => { if (m.docenteId === id) m.docenteId = ''; });
    Datos.guardar();
    vistaUsuarios();
  });
}

function vistaMaterias() {
  const e = Datos.e;
  const docentes = e.usuarios.filter(u => u.rol === 'docente').sort(porNombre);
  const nombreDocente = id => (e.usuarios.find(u => u.id === id) || { nombre: 'Sin asignar' }).nombre;
  $('#contenido').innerHTML = `<section class="tarjeta"><h2>Nueva materia</h2>
    <form id="formMateria" class="rejilla">
      <label>Materia<input name="nombre" required></label>
      <label>Curso<input name="curso" list="listaCursos" placeholder="Ej: 3RO BT A" autocomplete="off" required>${listaCursosHtml()}</label>
      <label class="ancho">Docente<select name="docente" required>
        ${docentes.length ? docentes.map(d => `<option value="${d.id}">${esc(d.nombre)}</option>`).join('') : '<option value="">Primero crea un docente</option>'}
      </select></label>
      <div class="ancho"><button class="boton">Guardar materia</button></div>
    </form></section>
    <section class="tarjeta"><h2>Materias (${e.materias.length})</h2>
    ${e.materias.length ? `<div class="tabla"><table><thead><tr><th>Materia</th><th>Curso</th><th>Docente</th><th></th></tr></thead><tbody>
      ${e.materias.slice().sort(porCurso).map(m => `<tr><td>${esc(m.nombre)}</td><td>${esc(m.curso)}</td><td>${esc(nombreDocente(m.docenteId))}</td>
      <td><button class="mini peligro" data-borrar="${m.id}">Borrar</button></td></tr>`).join('')}</tbody></table></div>` : '<p class="vacio">Aún no hay materias.</p>'}
    </section>`;

  $('#formMateria').addEventListener('submit', ev => {
    ev.preventDefault();
    const f = new FormData(ev.target);
    if (!f.get('docente')) return avisar('Crea un docente antes de registrar materias', true);
    e.materias.push({ id: Datos.nuevoId(), nombre: f.get('nombre').trim(), curso: normalizar(f.get('curso')), docenteId: f.get('docente') });
    Datos.guardar();
    avisar('Materia guardada');
    vistaMaterias();
  });

  $$('[data-borrar]').forEach(b => b.onclick = () => {
    if (!confirm('¿Eliminar la materia con su asistencia, lecciones y notas?')) return;
    const id = b.dataset.borrar;
    e.materias = e.materias.filter(m => m.id !== id);
    e.asistencia = e.asistencia.filter(a => a.materiaId !== id);
    e.lecciones = e.lecciones.filter(l => l.materiaId !== id);
    Datos.guardar();
    vistaMaterias();
  });
}

let filtroCurso = 'todos';

function informeCurso(curso) {
  const e = Datos.e;
  const ms = e.materias.filter(m => m.curso === curso).sort(porCurso);
  const ids = ms.map(m => m.id);
  const alumnos = e.usuarios.filter(u => u.rol === 'estudiante' && u.curso === curso).sort(porNombre);
  const materia = id => ms.find(m => m.id === id);
  const persona = id => e.usuarios.find(u => u.id === id) || { nombre: '(eliminado)', cedula: '' };
  const estados = { P: 'Presente', F: 'Falta', J: 'Justificada' };

  const asistencia = e.asistencia.filter(a => ids.includes(a.materiaId))
    .sort((a, b) => b.fecha.localeCompare(a.fecha)
      || materia(a.materiaId).nombre.localeCompare(materia(b.materiaId).nombre, 'es')
      || persona(a.estudianteId).nombre.localeCompare(persona(b.estudianteId).nombre, 'es'))
    .map(a => {
      const m = materia(a.materiaId);
      return [a.fecha, m.nombre, docenteDe(m.docenteId), persona(a.estudianteId).nombre, estados[a.estado] || a.estado];
    });

  const grupos = {};
  e.asistencia.filter(a => ids.includes(a.materiaId)).forEach(a => {
    const clave = a.fecha + '|' + a.materiaId;
    const g = grupos[clave] || (grupos[clave] = { fecha: a.fecha, materiaId: a.materiaId, P: 0, F: 0, J: 0 });
    if (g[a.estado] != null) g[a.estado]++;
  });
  const porDia = Object.values(grupos)
    .sort((a, b) => b.fecha.localeCompare(a.fecha) || materia(a.materiaId).nombre.localeCompare(materia(b.materiaId).nombre, 'es'))
    .map(g => {
      const m = materia(g.materiaId);
      const total = g.P + g.F + g.J;
      return [g.fecha, m.nombre, docenteDe(m.docenteId), g.P, g.F, g.J, total, total ? Math.round(g.P / total * 100) + '%' : '-'];
    });

  const notas = [];
  e.lecciones.filter(l => ids.includes(l.materiaId)).sort((a, b) => b.fecha.localeCompare(a.fecha)).forEach(l => {
    const m = materia(l.materiaId);
    Object.keys(l.notas || {}).forEach(id => {
      notas.push([m.nombre, docenteDe(m.docenteId), l.titulo, l.fecha, persona(id).nombre, Number(l.notas[id]).toFixed(2)]);
    });
  });

  const resultados = [];
  ms.forEach(m => alumnos.forEach(u => {
    const p = promedio(notasDe(m.id, u.id));
    resultados.push([m.nombre, docenteDe(m.docenteId), u.nombre, p == null ? '-' : p.toFixed(2), p == null ? 'Sin notas' : estadoNota(p, true)[0]]);
  }));

  return [
    { clave: 'materias', titulo: 'Materias y docentes', cols: ['Materia', 'Docente'], filas: ms.map(m => [m.nombre, docenteDe(m.docenteId)]) },
    { clave: 'estudiantes', titulo: 'Estudiantes', cols: ['Nombre', 'Cédula'], filas: alumnos.map(u => [u.nombre, u.cedula]) },
    { clave: 'asistencia-por-dia', titulo: 'Asistencia por día (cuántos asistieron)', cols: ['Fecha', 'Materia', 'Docente', 'Presentes', 'Faltas', 'Justificadas', 'Total', '% presentes'], filas: porDia },
    { clave: 'asistencia', titulo: 'Asistencia detallada', cols: ['Fecha', 'Materia', 'Docente', 'Estudiante', 'Estado'], filas: asistencia },
    { clave: 'notas', titulo: 'Notas por lección', cols: ['Materia', 'Docente', 'Lección', 'Fecha', 'Estudiante', 'Nota'], filas: notas },
    { clave: 'resultados', titulo: 'Resultados finales', cols: ['Materia', 'Docente', 'Estudiante', 'Promedio', 'Estado'], filas: resultados }
  ];
}

function informePersonal() {
  const e = Datos.e;
  const filas = e.usuarios.filter(u => u.rol !== 'estudiante')
    .sort((a, b) => a.rol.localeCompare(b.rol) || porNombre(a, b))
    .map(u => {
      const dicta = e.materias.filter(m => m.docenteId === u.id).sort(porCurso).map(m => m.nombre + ' (' + m.curso + ')').join(', ');
      return [u.nombre, u.cedula, ROLES[u.rol], dicta || '-'];
    });
  return { clave: 'personal', titulo: 'Docentes y administradores', cols: ['Nombre', 'Cédula', 'Tipo', 'Materias que dicta'], filas };
}

function descargarCSV(nombre, cols, filas) {
  const celda = v => {
    let s = String(v == null ? '' : v);
    if (/^[=+@]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
  };
  const texto = '\uFEFF' + [cols].concat(filas).map(f => f.map(celda).join(';')).join('\r\n');
  const url = URL.createObjectURL(new Blob([texto], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = nombre + '-' + hoy() + '.csv';
  a.click();
  URL.revokeObjectURL(url);
}

function vistaRespaldo() {
  const cursos = cursosExistentes();
  if (filtroCurso !== 'todos' && !cursos.includes(filtroCurso)) filtroCurso = 'todos';
  const descargas = [];

  const tabla = (t, prefijo) => {
    const i = descargas.push({ nombre: prefijo + '-' + t.clave, cols: t.cols, filas: t.filas }) - 1;
    return `<p><strong>${t.titulo} (${t.filas.length})</strong></p>
      <p class="noimprimir"><button class="mini" data-csv="${i}">Descargar para Excel</button></p>
      ${t.filas.length ? `<div class="tabla"><table><thead><tr>${t.cols.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>
        ${t.filas.map(f => `<tr>${f.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '<p class="vacio">Sin registros todavía.</p>'}`;
  };

  const mostrar = filtroCurso === 'todos' ? cursos : [filtroCurso];
  const secciones = mostrar.map(curso => {
    const prefijo = curso.replace(/[^A-Za-z0-9]+/g, '-');
    return `<section class="tarjeta"><h2>Curso ${esc(curso)}</h2>${informeCurso(curso).map(t => tabla(t, prefijo)).join('')}</section>`;
  }).join('');
  const personal = filtroCurso === 'todos' ? `<section class="tarjeta">${tabla(informePersonal(), 'personal')}</section>` : '';

  $('#contenido').innerHTML = `<section class="tarjeta">${encabezadoImpresion()}<h2>Informes por curso</h2>
    <p>Cada curso tiene su propia asistencia, sus notas y sus docentes. Si un docente da clases en varios cursos, aparece en cada uno.</p>
    <div class="noimprimir"><label>Ver<select id="filtroCurso"><option value="todos">Todos los cursos</option>
      ${cursos.map(c => `<option value="${esc(c)}" ${c === filtroCurso ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></label>
    <button class="boton" onclick="window.print()">Imprimir o guardar como PDF</button></div></section>
    ${cursos.length ? secciones : '<section class="tarjeta"><p class="vacio">Todavía no hay cursos registrados.</p></section>'}
    ${personal}`;

  $('#filtroCurso').onchange = ev => { filtroCurso = ev.target.value; vistaRespaldo(); };
  $$('[data-csv]').forEach(b => b.onclick = () => {
    const d = descargas[b.dataset.csv];
    descargarCSV(d.nombre, d.cols, d.filas);
  });
}

function vistaCuenta() {
  $('#contenido').innerHTML = `<section class="tarjeta"><h2>Mi cuenta</h2>
    <p><strong>${esc(actual.nombre)}</strong><br>Cédula: ${esc(actual.cedula)}${actual.curso ? '<br>Curso: ' + esc(actual.curso) : ''}</p>
    <form id="formCuenta"><h2>Cambiar clave</h2>
      <label>Clave actual<input type="password" name="vieja" required></label>
      <label>Clave nueva<input type="password" name="nueva" minlength="6" required></label>
      <label>Repetir clave nueva<input type="password" name="nueva2" minlength="6" required></label>
      <button class="boton">Actualizar clave</button></form></section>`;

  $('#formCuenta').addEventListener('submit', async ev => {
    ev.preventDefault();
    const f = new FormData(ev.target);
    if (f.get('nueva') !== f.get('nueva2')) return avisar('Las claves nuevas no coinciden', true);
    try {
      await Datos.cambiarClave(f.get('vieja'), f.get('nueva'));
      ev.target.reset();
      avisar('Clave actualizada');
    } catch (err) {
      avisar(err.message, true);
    }
  });
}

function selectorMateria(ms) {
  if (!ms.some(m => m.id === sel.materia)) sel.materia = ms[0].id;
  return `<label>Materia<select id="selMateria">${ms.map(m => `<option value="${m.id}" ${m.id === sel.materia ? 'selected' : ''}>${esc(m.nombre)} - ${esc(m.curso)}</option>`).join('')}</select></label>`;
}

function vistaAsistencia() {
  const ms = materiasDe(actual);
  if (!ms.length) return sinDatos('Todavía no tienes materias asignadas. Pídele al administrador que te asigne una.');
  if (!sel.fecha) sel.fecha = hoy();
  const head = selectorMateria(ms);
  const m = ms.find(x => x.id === sel.materia);
  const alumnos = estudiantesDe(m);
  const reg = {};
  Datos.e.asistencia.filter(a => a.materiaId === m.id && a.fecha === sel.fecha).forEach(a => { reg[a.estudianteId] = a.estado; });

  $('#contenido').innerHTML = `<section class="tarjeta"><h2>Tomar asistencia</h2>
    <div class="rejilla">${head}<label>Fecha<input type="date" id="selFecha" value="${sel.fecha}" max="${hoy()}"></label></div>
    ${alumnos.length ? `<form id="formAsistencia"><ul class="lista">
      ${alumnos.map((a, i) => `<li><span>${i + 1}. ${esc(a.nombre)}</span><div class="opciones">
        ${[['P', 'Presente'], ['F', 'Falta'], ['J', 'Justificada']].map(([v, t]) => `<label class="op ${v}"><input type="radio" name="e_${a.id}" value="${v}" ${(reg[a.id] || 'P') === v ? 'checked' : ''}><span>${t}</span></label>`).join('')}
      </div></li>`).join('')}</ul>
      <p class="datos" id="conteo"></p>
      <button class="boton">Guardar asistencia</button></form>` : '<p class="vacio">No hay estudiantes registrados en este curso.</p>'}
    </section>`;

  $('#selMateria').onchange = ev => { sel.materia = ev.target.value; vistaAsistencia(); };
  $('#selFecha').onchange = ev => { sel.fecha = ev.target.value || hoy(); vistaAsistencia(); };
  const form = $('#formAsistencia');
  if (form) {
    const guardada = Object.keys(reg).length > 0;
    const contar = () => {
      const v = { P: 0, F: 0, J: 0 };
      alumnos.forEach(a => {
        const r = form.querySelector('input[name="e_' + a.id + '"]:checked');
        if (r) v[r.value]++;
      });
      $('#conteo').innerHTML = `<strong>Presentes: ${v.P}</strong> · Faltas: ${v.F} · Justificadas: ${v.J} · Total: ${alumnos.length}${guardada ? '' : ' · Esta fecha todavía no se ha guardado'}`;
    };
    form.addEventListener('change', contar);
    contar();
  }
  if (form) form.addEventListener('submit', ev => {
    ev.preventDefault();
    const e = Datos.e;
    e.asistencia = e.asistencia.filter(a => !(a.materiaId === m.id && a.fecha === sel.fecha));
    alumnos.forEach(a => e.asistencia.push({ id: m.id + '_' + sel.fecha + '_' + a.id, materiaId: m.id, fecha: sel.fecha, estudianteId: a.id, estado: new FormData(form).get('e_' + a.id) }));
    Datos.guardar();
    avisar('Asistencia guardada');
    vistaAsistencia();
  });
}

let editandoLeccion = null;

function vistaLecciones() {
  const ms = materiasDe(actual);
  if (actual.rol === 'estudiante') return leccionesEstudiante(ms);
  if (!ms.length) return sinDatos('Todavía no tienes materias asignadas. Pídele al administrador que te asigne una.');
  const e = Datos.e;
  const head = selectorMateria(ms);
  const m = ms.find(x => x.id === sel.materia);
  const alumnos = estudiantesDe(m);
  const propias = e.lecciones.filter(l => l.materiaId === m.id).sort((a, b) => b.fecha.localeCompare(a.fecha));
  const previa = propias.find(l => l.id === editandoLeccion) || null;
  if (!previa) editandoLeccion = null;
  const notas = previa ? previa.notas || {} : {};

  $('#contenido').innerHTML = `<section class="tarjeta"><div class="rejilla">${head}</div></section>
    <section class="tarjeta"><h2>${previa ? 'Editar lección' : 'Nueva lección'}</h2>
    <form id="formLeccion">
      <label>Título de la lección<input name="titulo" value="${esc(previa ? previa.titulo : '')}" required></label>
      <label>Contenido (opcional)<textarea name="texto">${esc(previa ? previa.texto : '')}</textarea></label>
      ${alumnos.length ? `<div class="tabla"><table><thead><tr><th>Estudiante</th><th>Nota (0 a 10)</th></tr></thead><tbody>
        ${alumnos.map(a => `<tr><td>${esc(a.nombre)}</td><td><input type="number" min="0" max="10" step="0.01" inputmode="decimal" name="n_${a.id}" value="${notas[a.id] == null ? '' : notas[a.id]}"></td></tr>`).join('')}
        </tbody></table></div><p class="datos">Si dejas una nota vacía, el estudiante aparece como sin calificar.</p>` : '<p class="vacio">No hay estudiantes registrados en este curso.</p>'}
      <button class="boton">${previa ? 'Guardar cambios' : 'Publicar lección'}</button>
      ${previa ? '<button type="button" class="mini" id="cancelar">Cancelar</button>' : ''}
    </form></section>
    <section class="tarjeta"><h2>Lecciones publicadas (${propias.length})</h2>
    ${propias.length ? propias.map(l => `<article class="leccion"><strong>${esc(l.titulo)}</strong><br>
      <small>${esc(l.fecha)} · Promedio del curso: ${fmt(promedio(Object.values(l.notas || {})))}</small>
      ${l.texto ? `<p>${esc(l.texto)}</p>` : ''}
      <button class="mini" data-editar="${l.id}">Editar</button> <button class="mini peligro" data-borrar="${l.id}">Borrar</button></article>`).join('') : '<p class="vacio">Aún no has publicado lecciones en esta materia.</p>'}</section>`;

  $('#selMateria').onchange = ev => { sel.materia = ev.target.value; editandoLeccion = null; vistaLecciones(); };
  const cancelar = $('#cancelar');
  if (cancelar) cancelar.onclick = () => { editandoLeccion = null; vistaLecciones(); };

  $('#formLeccion').addEventListener('submit', ev => {
    ev.preventDefault();
    const f = new FormData(ev.target);
    const calif = {};
    for (const a of alumnos) {
      const v = f.get('n_' + a.id);
      if (v === null || v === '') continue;
      const n = Number(v);
      if (n < 0 || n > 10) return avisar('Las notas deben estar entre 0 y 10', true);
      calif[a.id] = n;
    }
    const datos = { titulo: f.get('titulo').trim(), texto: f.get('texto').trim(), notas: calif };
    if (previa) Object.assign(previa, datos);
    else e.lecciones.push(Object.assign({ id: Datos.nuevoId(), materiaId: m.id, fecha: hoy() }, datos));
    Datos.guardar();
    avisar(previa ? 'Lección actualizada' : 'Lección publicada');
    editandoLeccion = null;
    vistaLecciones();
  });

  $$('[data-editar]').forEach(b => b.onclick = () => {
    editandoLeccion = b.dataset.editar;
    vistaLecciones();
    window.scrollTo(0, 0);
  });
  $$('[data-borrar]').forEach(b => b.onclick = () => {
    if (!confirm('¿Borrar esta lección con sus notas?')) return;
    e.lecciones = e.lecciones.filter(l => l.id !== b.dataset.borrar);
    Datos.guardar();
    vistaLecciones();
  });
}

function leccionesEstudiante(ms) {
  if (!ms.length) return sinDatos('Aún no hay materias registradas para tu curso.');
  $('#contenido').innerHTML = ms.map(m => {
    const ls = Datos.e.lecciones.filter(l => l.materiaId === m.id).sort((a, b) => b.fecha.localeCompare(a.fecha));
    const p = promedio(notasDe(m.id, actual.id));
    return `<section class="tarjeta"><h2>${esc(m.nombre)}</h2>
      <p class="datos">Curso: ${esc(m.curso)} · Docente: ${esc(docenteDe(m.docenteId))}</p>
      <p><strong>Promedio actual: ${fmt(p)}</strong></p>
      ${ls.length ? ls.map(l => {
        const n = (l.notas || {})[actual.id];
        const clase = n == null ? '' : n >= 7 ? 'ok' : n >= 4 ? 'just' : 'mal';
        return `<article class="leccion"><strong>${esc(l.titulo)}</strong><br><small>${esc(l.fecha)}</small>
          ${l.texto ? `<p>${esc(l.texto)}</p>` : ''}
          <span class="etiqueta ${clase}">${n == null ? 'Sin calificar' : 'Tu nota: ' + Number(n).toFixed(2)}</span></article>`;
      }).join('') : '<p class="vacio">Todavía no hay lecciones publicadas.</p>'}</section>`;
  }).join('');
}

function vistaResumen() {
  const ms = materiasDe(actual);
  if (!ms.length) return sinDatos('Aún no hay materias registradas para tu curso.');
  $('#contenido').innerHTML = `<div class="resumen">${ms.map(m => {
    const regs = Datos.e.asistencia.filter(a => a.materiaId === m.id && a.estudianteId === actual.id);
    const p = regs.filter(r => r.estado === 'P').length;
    const f = regs.filter(r => r.estado === 'F');
    const j = regs.filter(r => r.estado === 'J').length;
    const pct = regs.length ? Math.round((p + j) / regs.length * 100) : null;
    return `<section class="tarjeta"><h2>${esc(m.nombre)}</h2>
      <p class="datos">Curso: ${esc(m.curso)} · Docente: ${esc(docenteDe(m.docenteId))}</p>
      ${pct == null ? '<p class="datos">Sin registros todavía</p>' : `<strong>${pct}% de asistencia</strong>
      <div class="barra-pct"><i style="width:${pct}%"></i></div>
      <p class="datos">Presente: ${p} · Faltas: ${f.length} · Justificadas: ${j}</p>
      ${f.length ? `<p class="datos">Fechas de falta: ${f.map(x => esc(x.fecha)).sort().join(', ')}</p>` : ''}`}
    </section>`;
  }).join('')}</div>`;
}

function vistaBoleta() {
  const ms = materiasDe(actual).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
  if (!ms.length) return sinDatos('Aún no hay materias registradas para tu curso.');
  const filas = ms.map(m => {
    const lecciones = Datos.e.lecciones
      .filter(l => l.materiaId === m.id && l.notas && l.notas[actual.id] != null)
      .sort((a, b) => a.fecha.localeCompare(b.fecha));
    return { m, lecciones, p: promedio(lecciones.map(l => l.notas[actual.id])) };
  });
  const general = promedio(filas.filter(f => f.p != null).map(f => f.p));
  const [textoFinal, claseFinal] = estadoNota(general, true);

  $('#contenido').innerHTML = `<section class="tarjeta">${encabezadoImpresion()}<h2>Boleta final</h2>
    <p><strong>${esc(actual.nombre)}</strong><br>Curso: ${esc(actual.curso)}</p>
    <div class="tabla"><table><thead><tr><th>Materia</th><th>Docente</th><th>Lecciones calificadas</th><th>Promedio</th><th>Estado</th></tr></thead><tbody>
    ${filas.map(f => { const [txt, c] = estadoNota(f.p, true); return `<tr><td>${esc(f.m.nombre)}</td><td>${esc(docenteDe(f.m.docenteId))}</td><td>${f.lecciones.length}</td><td>${fmt(f.p)}</td><td><span class="etiqueta ${c}">${txt}</span></td></tr>`; }).join('')}
    </tbody></table></div>
    <p><strong>Resultado final: ${fmt(general)}</strong> <span class="etiqueta ${claseFinal}">${textoFinal}</span></p>
    <h2>Detalle de notas</h2>
    ${filas.map(f => `<p class="datos"><strong>${esc(f.m.nombre)}:</strong> ${f.lecciones.length ? f.lecciones.map(l => esc(l.titulo) + ' (' + Number(l.notas[actual.id]).toFixed(2) + ')').join(' · ') : 'sin notas todavía'}</p>`).join('')}
    <button class="boton noimprimir" onclick="window.print()">Imprimir boleta</button></section>`;
}

const VISTAS = {
  usuarios: vistaUsuarios,
  materias: vistaMaterias,
  respaldo: vistaRespaldo,
  cuenta: vistaCuenta,
  asistencia: vistaAsistencia,
  lecciones: vistaLecciones,
  resumen: vistaResumen,
  boleta: vistaBoleta
};

iniciar();
