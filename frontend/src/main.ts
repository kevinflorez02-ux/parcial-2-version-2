import './style.css';
declare global {
  interface Window {
    seleccionarUsuario: (id: number) => void;
    eliminarUsuario: (id: number) => Promise<void>;
  }
}
const app = document.querySelector('#app')!;

let animesGlobal: any[] = [];
let usuarioActivo: number = 1;

const API = "http://localhost:3000";

// ===================== CARGAR TODO =====================
async function cargar() {
  const res = await fetch(`${API}/anime`);
  const data = await res.json();

  animesGlobal = data;

  render(data);
  cargarUsuarios();
}

// ===================== RENDER =====================
function render(data: any[]) {
  app.innerHTML = `
    <h1>🎌 Anime App</h1>

    <h2>👤 Usuario activo: ${usuarioActivo}</h2>

    <!-- USUARIOS -->
    <h2>Usuarios</h2>

    <div class="formulario">
      <input id="nombreUsuario" placeholder="Nombre usuario"/>
      <button id="btnCrearUsuario">Crear Usuario</button>
    </div>

    <div id="listaUsuarios"></div>

    <hr>

    <!-- ANIME -->
    <h2>➕ Crear Anime</h2>

    <div class="formulario">
      <input id="nombre" placeholder="Nombre"/>
      <input id="sinopsis" placeholder="Sinopsis"/>
      <input id="puntuacion" placeholder="Puntuación"/>
      <button id="btnCrear">Crear Anime</button>
    </div>

    <div class="formulario">
      <input id="buscador" placeholder="🔎 Buscar anime..."/>
    </div>

    <div class="grid">
      ${data.map((a: any) => `
        <div class="card">
          <h2>${a.nombre}</h2>
          <p>${a.sinopsis}</p>
          <p>⭐ ${a.puntuacion}</p>

          <div class="actions">
            <button data-id="${a.id}" class="eliminar">Eliminar</button>
            <button data-id="${a.id}" class="favorito">❤️ Favorito</button>
            <button data-id="${a.id}" class="editar">✏️ Editar</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  // EVENTOS
  document.getElementById('btnCrear')!.addEventListener('click', crearAnime);
  document.getElementById('btnCrearUsuario')!.addEventListener('click', crearUsuario);

  document.getElementById('buscador')!.addEventListener('input', (e: any) => {
    const texto = e.target.value.toLowerCase();

    const filtrados = animesGlobal.filter(a =>
      a.nombre.toLowerCase().includes(texto)
    );

    render(filtrados);
  });

  // ELIMINAR ANIME
  document.querySelectorAll('.eliminar').forEach(btn => {
    btn.addEventListener('click', async (e: any) => {
      const id = e.target.dataset.id;

      await fetch(`${API}/anime/${id}`, {
        method: 'DELETE'
      });

      cargar();
    });
  });

  // FAVORITOS (CORREGIDO)
  document.querySelectorAll('.favorito').forEach(btn => {
    btn.addEventListener('click', async (e: any) => {
      const animeId = e.target.dataset.id;

      await fetch(`${API}/user/${usuarioActivo}/favorite/${animeId}`, {
        method: 'POST'
      });

      alert("❤️ Agregado al usuario " + usuarioActivo);
      cargarUsuarios();
    });
  });

  // EDITAR
  document.querySelectorAll('.editar').forEach(btn => {
    btn.addEventListener('click', async (e: any) => {
      const id = e.target.dataset.id;

      const nuevoNombre = prompt("Nuevo nombre:");
      if (!nuevoNombre) return;

      await fetch(`${API}/anime/${id}`, {
        method: 'PUT',
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          nombre: nuevoNombre
        })
      });

      cargar();
    });
  });
}


async function crearAnime() {
  const nombre = (document.getElementById('nombre') as HTMLInputElement).value;
  const sinopsis = (document.getElementById('sinopsis') as HTMLInputElement).value;
  const puntuacion = Number((document.getElementById('puntuacion') as HTMLInputElement).value);

  await fetch(`${API}/anime`, {
    method: 'POST',
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      id: Date.now(),
      nombre,
      sinopsis,
      puntuacion
    })
  });

  cargar();
}


async function crearUsuario() {
  const nombre = (document.getElementById('nombreUsuario') as HTMLInputElement).value;

  if (!nombre) {
    alert("Escribe un nombre");
    return;
  }

  await fetch(`${API}/user`, {
    method: 'POST',
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ nombre })
  });

  cargarUsuarios();
}


async function cargarUsuarios() {
  const res = await fetch(`${API}/user`);
  const data = await res.json();

  const cont = document.getElementById('listaUsuarios')!;

  cont.innerHTML = `
    ${data.map((u: any) => `
      <div>
        <b>${u.nombre}</b> (ID: ${u.id}) ❤️ ${u.favoritos.join(", ")}

        <button onclick="seleccionarUsuario(${u.id})">Usar</button>
        <button onclick="eliminarUsuario(${u.id})">❌</button>
      </div>
    `).join('')}
  `;
}


window.seleccionarUsuario = (id: number) => {
  usuarioActivo = id;
  alert("Usuario activo: " + id);
};

window.eliminarUsuario = async (id: number) => {
  await fetch(`${API}/user/${id}`, {
    method: "DELETE"
  });

  cargarUsuarios();
};


cargar();
