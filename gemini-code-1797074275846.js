// 1. CAMBIO DE PANTALLA (perfil del usuario)
const tabs = document.querySelectorAll('.tab');
const pantallas = document.querySelectorAll('.pantalla');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.toggle('activa', t === tab));
    pantallas.forEach((p) => p.classList.toggle('activa', p.id === tab.dataset.pantalla));
  });
});

// 2. PANTALLA 1: asistente (simulado) y filtro de dificultad
const chips = document.querySelectorAll('.chip');
const destinos = document.querySelectorAll('.destino');
const nivel = document.querySelector('#nivel');
const deseo = document.querySelector('#deseo');
const resultado = document.querySelector('#resultado');

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    chip.classList.toggle('activo');
    chip.setAttribute('aria-pressed', chip.classList.contains('activo'));
  });
});

function filtrar() {
  const elegidos = [...chips].filter((c) => c.classList.contains('activo')).map((c) => c.dataset.interes);
  const texto = deseo.value.toLowerCase();
  const sinFiltro = elegidos.length === 0 && texto === '';
  let visibles = 0;

  destinos.forEach((d) => {
    const intereses = d.dataset.interes.split(' ');
    const porChip = elegidos.some((i) => intereses.includes(i));
    const porTexto = intereses.some((i) => texto.includes(i.slice(0, 5)));
    const okNivel = nivel.value === 'todos' || d.dataset.nivel === nivel.value;
    const mostrar = (sinFiltro || porChip || porTexto) && okNivel;
    d.hidden = !mostrar;
    if (mostrar) visibles++;
  });
  resultado.textContent = visibles + (visibles === 1 ? ' destino para ti' : ' destinos para ti');
}
document.querySelector('#recomendar').addEventListener('click', filtrar);
nivel.addEventListener('change', filtrar);

// 3. PANTALLA 2: presupuesto que se recalcula
const personas = document.querySelector('#personas');
const total = document.querySelector('#total');
const filas = document.querySelectorAll('[data-precio]');

function calcular() {
  const n = Number(personas.value);
  let suma = 0;
  filas.forEach((fila) => {
    const subtotal = Number(fila.dataset.precio) * n;
    fila.querySelector('.monto').textContent = 'S/ ' + subtotal;
    suma += subtotal;
  });
  total.textContent = 'S/ ' + suma;
}
personas.addEventListener('change', calcular);
calcular();

document.querySelector('#guardar').addEventListener('click', () => {
  document.querySelector('#msg2').textContent = 'Plan familiar guardado. Total: ' + total.textContent;
});

// 4. PANTALLA 3: confirmación antes de reservar y asistente de voz (simulado)
const msg3 = document.querySelector('#msg3');
document.querySelector('#confirmar').addEventListener('click', () => {
  msg3.textContent = '✓ Reserva confirmada. Tu viaje quedó guardado sin conexión.';
});
document.querySelector('#cancelar').addEventListener('click', () => {
  msg3.textContent = 'No se hizo ninguna reserva ni ningún cobro.';
});
document.querySelector('#hablar').addEventListener('click', () => {
  msg3.textContent = 'Te escucho... (aquí el asistente recibiría tu pedido por voz).';
});