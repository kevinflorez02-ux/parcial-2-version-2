import './style.css';

const app = document.querySelector('#app')!;

let animesGlobal: any[] = [];

async function cargar() {
  const res = await fetch('http://localhost:3000/anime');
  const data = await res.json();

  animesGlobal = data;

  render(data);
}

function render(data: any[]) {
  app.innerHTML = `
    <h1>🎌 Anime App</h1>

    <div class="formulario">
      <input id="nombre" placeholder="Nombre"/>
      <input id="sinopsis" placeholder="Sinopsis"/>
      <input id="puntuacion" placeholder="Puntuación"/>
      <button id="btnCrear" class="btn-crear">Crear</button>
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
            <button data-id="${a.id}" class="btn-delete eliminar">
              Eliminar
            </button>
            <button data-id="${a.id}" class="btn-fav favorito">
              ❤️ Favorito
            </button>
            <button data-id="${a.id}" class="btn-edit editar">
              ✏️ Editar
            </button>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  // CREAR
  document.getElementById('btnCrear')!.addEventListener('click', crear);

  // BUSCADOR
  document.getElementById('buscador')!.addEventListener('input', (e: any) => {
    const texto = e.target.value.toLowerCase();

    const filtrados = animesGlobal.filter(a =>
      a.nombre.toLowerCase().includes(texto)
    );

    render(filtrados);
  });

  // ELIMINAR
  document.querySelectorAll('.eliminar').forEach(btn => {
    btn.addEventListener('click', async (e: any) => {
      const id = e.target.dataset.id;
      await fetch(`http://localhost:3000/anime/${id}`, {
        method: 'DELETE'
      });
      cargar();
    });
  });

  // FAVORITO
  document.querySelectorAll('.favorito').forEach(btn => {
    btn.addEventListener('click', async (e: any) => {
      const id = e.target.dataset.id;
      await fetch(`http://localhost:3000/user/1/favorite/${id}`, {
        method: 'POST'
      });
      alert('❤️ Agregado a favoritos');
    });
  });

  // EDITAR
  document.querySelectorAll('.editar').forEach(btn => {
    btn.addEventListener('click', async (e: any) => {
      const id = e.target.dataset.id;

      const nuevoNombre = prompt('Nuevo nombre:');
      if (!nuevoNombre) return;

      await fetch(`http://localhost:3000/anime/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          nombre: nuevoNombre
        })
      });

      cargar();
    });
  });
}

async function crear() {
  const nombre = (document.getElementById('nombre') as HTMLInputElement).value;
  const sinopsis = (document.getElementById('sinopsis') as HTMLInputElement).value;
  const puntuacion = Number((document.getElementById('puntuacion') as HTMLInputElement).value);

  await fetch('http://localhost:3000/anime', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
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

cargar();
