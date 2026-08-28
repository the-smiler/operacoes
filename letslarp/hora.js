// 1. Pegar a hora atual
const agora = new Date();
const hora = agora.getHours();
const minutos = agora.getMinute();
const minutosFormatados = String(minutos).padStart(2, '0');
const horaTexto = `${hora}:${minutosFormatados}`;

// 2. Selecionar elementos do HTML
const pagina     = document.getElementById('pagina');
const emojiEl    = document.getElementById('emoji');
const saudacaoEl = document.getElementById('saudacao');
const horarioEl  = document.getElementById('horario');

// 3. Variaveis que guardam o resultado
let turno    = '';
let EmojiStr = '';
let msg      = '';

// 4. Decidir o turno com if/else
if (hora >= 5 && hora < 12) {
  turno    = 'manha';
  emojiStr = '';
  msg      = 'Bom dia!!!';
  
} else if (hora >= 18 && hora < 23) {
  turno    = 'noite';
  emojiStr = '';
  msg      = 'Boa madrugada!';
} else {
  turno
 
}

// 5. Aplicar o tema na página
pagina.classList.add(turno);

// 6. Colocar o conteúdo nos elementos
emojiEl.textContent    = emojiStr;
saudacaoEl.textContent = msg;
horarioEl.textContent  = `São ${horatexto}h`;

// 7. Log para desenvolvedor
console.log(`Turno: ${turno} / Hora: ${horaTexto}`)