/* ==============================================
   PRESENTE DIGITAL ROMÂNTICO — script.js
   ============================================== */

/* ============================================
   ✏️  CONFIGURAÇÕES — EDITE AQUI!
   ============================================

   PERGUNTA 3: Como alterar o texto?
   Basta trocar o texto abaixo entre os backticks (`)
   Use \n para pular linha, ou simplesmente aperte Enter dentro das aspas.

   FOTO e VÍDEO:
   Coloque os arquivos na MESMA pasta que o index.html.
   O nome aqui deve ser IDÊNTICO ao nome do arquivo (incluindo extensão).
   Exemplo: se seu arquivo se chama "nossa_foto.jpg", escreva "nossa_foto.jpg"
   ⚠️  Atenção: maiúsculas e minúsculas importam! "Foto.JPG" ≠ "foto.jpg"
   ============================================ */

/* ── Texto da carta ────────────────────────── */
const cartaTexto = `hoje é um dia especial, nosso primeiro dia dos namorados!

sinceramente, todos os dias têm sido especiais desde o momento em que tomamos banho juntos e você me perguntou se eu queria ser sua namorada.

me lembro de madrugadas em que chorava na cama, me perguntando se algum dia alguém gostaria da minha companhia sem que eu precisasse me esforçar para ser diferente. hoje, termino de estudar e volto para a cama para encontrar você me contando o que achou de um livro da minha estante numa quarta feira à noite. e, de alguma forma, são justamente esses momentos que mais me marcam.

que sorte a minha poder dividir com você momentos tão genuínos.

você torna tudo mais leve. sua alegria, calma e ternura são contagiantes. desejo tudo em dobro para você, você merece.

te amo, Thomas. feliz dia dos namorados (e 6 meses de namoro omg)!
-Lívia`;

/* ── Nome do arquivo de vídeo ──────────────── */
const videoURL = "video.mp4.mp4";
//               ↑ troque pelo nome exato do seu arquivo

/* ── Nome do arquivo de foto ───────────────── */
const fotoFinal = "foto.png.PNG";
//                ↑ troque pelo nome exato do seu arquivo

/* ============================================
   FIM DAS CONFIGURAÇÕES — não precisa mexer
   no restante do código para personalizar!
   ============================================ */

/* ── Estado ── */
const visitados = new Set();
let boxAberta = false;

/* ── Navegação ── */
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id)?.classList.add('active');
}
function ir(id) {
  const ov = document.getElementById('page-transition');
  ov.style.pointerEvents = 'all';
  ov.classList.add('flash');
  setTimeout(() => { showPage(id); ov.classList.remove('flash'); ov.style.pointerEvents = 'none'; }, 460);
}

/* ── Corações flutuantes (página 1) ── */
function criarCorações() {
  const c = document.getElementById('hearts-bg');
  const e = ['❤️','💕','💗','💖','💓'];
  for (let i = 0; i < 18; i++) {
    const h = document.createElement('span');
    h.className = 'heart-float';
    h.textContent = e[~~(Math.random()*e.length)];
    h.style.cssText = `left:${Math.random()*100}vw;font-size:${.8+Math.random()*1.4}rem;animation-duration:${6+Math.random()*10}s;animation-delay:${-Math.random()*12}s`;
    c.appendChild(h);
  }
}

/* ── Botão NÃO ── */
function initBotaoNao() {
  const btn = document.getElementById('btn-nao');
  const M = 14;
  let bx = window.innerWidth/2 + 90;
  let by = window.innerHeight/2 + 10;

  const mover = (anim) => {
    btn.style.transition = anim ? 'left .2s cubic-bezier(.25,.8,.25,1),top .2s cubic-bezier(.25,.8,.25,1)' : 'none';
    btn.style.left = bx+'px'; btn.style.top = by+'px';
  };

  const fugir = (cx, cy) => {
    const vw=window.innerWidth, vh=window.innerHeight;
    const bw=btn.offsetWidth||78, bh=btn.offsetHeight||44;
    let dx=(bx+bw/2)-cx, dy=(by+bh/2)-cy;
    const d=Math.hypot(dx,dy)||1, f=Math.min(200,14000/d);
    dx=dx/d*f+(Math.random()-.5)*50; dy=dy/d*f+(Math.random()-.5)*50;
    bx=Math.max(M,Math.min(vw-bw-M,bx+dx));
    by=Math.max(M,Math.min(vh-bh-M,by+dy));
    mover(true);
  };

  mover(false);
  window.addEventListener('resize', () => { bx=window.innerWidth/2+90; by=window.innerHeight/2+10; mover(false); });

  document.addEventListener('mousemove', e => {
    if (!document.getElementById('page-1').classList.contains('active')) return;
    const bw=btn.offsetWidth||78, bh=btn.offsetHeight||44;
    if (Math.hypot(e.clientX-(bx+bw/2), e.clientY-(by+bh/2)) < 120) fugir(e.clientX, e.clientY);
  });
  btn.addEventListener('mouseenter', () => fugir(window.innerWidth/2, window.innerHeight/2));
  btn.addEventListener('touchstart', e => { e.preventDefault(); const t=e.touches[0]; fugir(t.clientX,t.clientY); }, {passive:false});
}

/* ── Caixa coração — evento de clique nos bombons SVG ── */
function initCaixa() {
  const svg = document.getElementById('box-svg');

  // Clique geral: se clicar fora de bombom abre a caixa
  svg.addEventListener('click', e => {
    // Verifica se clicou num bombom vermelho
    const bomGroup = e.target.closest('.choco-svg.vermelho');
    if (bomGroup) {
      if (!boxAberta) return; // ainda não abriu
      abrirBombom(bomGroup);
      return;
    }
    // Clicou na caixa fechada → abre
    if (!boxAberta) abrirCaixa();
  });
}

function abrirCaixa() {
  boxAberta = true;
  const svg = document.getElementById('box-svg');
  const label = document.getElementById('click-label');
  const hint  = document.getElementById('box-hint');

  // Remove cursor de clique da caixa inteira
  svg.style.cursor = 'default';
  svg.style.transition = 'transform .2s';
  svg.addEventListener('mouseenter', () => {}, {once:true}); // remove hover

  // Fade do label
  if (label) { label.style.opacity = '0'; }

  // Anima: esconde o laço (sobe e some)
  const bow = svg.querySelector('#bow-group, g[transform*="translate(210,55)"]');

  // Troca o texto
  hint.style.opacity = '0';
  setTimeout(() => {
    hint.textContent = 'Clique nos bombons com embalagem vermelha!';
    hint.style.opacity = '1';
  }, 350);

  // Remove o SVG estático e mostra versão aberta (já está sempre visível,
  // apenas os bombons não eram clicáveis antes)
  // Cursor nos bombons vermelhos
  document.querySelectorAll('.choco-svg.vermelho').forEach(g => {
    g.style.cursor = 'pointer';
  });
}

function abrirBombom(group) {
  const tipo = group.dataset.tipo;
  const id   = group.id;

  // Animação de bounce
  group.style.transition = 'transform .15s ease';
  group.style.transform  = 'translate(0,-8px) scale(1.15)';
  setTimeout(() => { group.style.transform = ''; }, 200);

  // Marca como visitado
  if (!visitados.has(id)) {
    visitados.add(id);
    group.setAttribute('opacity', '0.75');
    // badge ✓ — adicionado via foreignObject não funciona bem em SVG,
    // então usamos um pequeno círculo SVG
    const ns = 'http://www.w3.org/2000/svg';
    const badge = document.createElementNS(ns, 'circle');
    badge.setAttribute('r','10'); badge.setAttribute('fill','#fff');
    badge.setAttribute('stroke','#c0392b'); badge.setAttribute('stroke-width','2');
    const txt = document.createElementNS(ns, 'text');
    txt.setAttribute('text-anchor','middle'); txt.setAttribute('dy','4');
    txt.setAttribute('font-size','10'); txt.setAttribute('fill','#c0392b');
    txt.setAttribute('font-weight','bold'); txt.textContent='✓';
    // posição do badge: canto superior direito de cada bombom
    const positions = { 'choco-0':[-2,-26], 'choco-1':[-2,-30], 'choco-2':[-2,-24] };
    const [bx,by2] = positions[id] || [30,-25];
    badge.setAttribute('cx', bx); badge.setAttribute('cy', by2);
    txt.setAttribute('x', bx); txt.setAttribute('y', by2);
    group.appendChild(badge); group.appendChild(txt);
  }

  setTimeout(() => {
    if (tipo === 'carta') irParaCarta();
    if (tipo === 'video') irParaVideo();
    if (tipo === 'foto')  irParaFoto();
  }, 220);
}

/* ── Surpresas ── */
function irParaCarta() {
  document.getElementById('carta-container').innerHTML = `
    <div class="envelope-wrap">
      <div class="envelope">
        <div class="envelope-back-flap"></div>
        <div class="envelope-body"></div>
      </div>
      <div class="letter-paper">${cartaTexto.replace(/\n/g,'<br>')}</div>
    </div>`;
  ir('page-carta');
}

function irParaVideo() {
  let furos=''; for(let i=0;i<20;i++) furos+='<div class="film-hole"></div>';
  document.getElementById('video-container').innerHTML = `
    <div class="cinema-frame">
      <div class="film-strip">${furos}</div>
      <div class="cinema-screen">
        <video controls autoplay playsinline>
          <source src="${videoURL}" type="video/mp4">
          <source src="${videoURL.replace(/\.mp4$/i,'.mov')}" type="video/quicktime">
          Seu navegador não suporta vídeo HTML5.
        </video>
      </div>
      <div class="film-strip">${furos}</div>
      <p class="cinema-caption">Algumas memórias de uma infinidade que ainda vamos partilhar.</p>
    </div>`;
  ir('page-video');
}

function irParaFoto() {
  document.getElementById('foto-container').innerHTML = `
    <div class="foto-wrap">
      <div class="foto-frame">
        <img src="${fotoFinal}" alt="Foto do casal"
          onerror="this.parentElement.innerHTML='<div class=\\'foto-placeholder\\'>📸<br><small style=\\'font-size:.7rem;color:#a00\\'>Arquivo não encontrado:<br>${fotoFinal}</small></div>'"/>
      </div>
      <p class="foto-caption">Me dê um beijo e ganhe seu presente. ❤️</p>
    </div>`;
  criarChuvaDeCorações();
  ir('page-foto');
}

function criarChuvaDeCorações() {
  const c=document.getElementById('hearts-rain'); c.innerHTML='';
  const e=['❤️','💕','💗','💖','💓','🌹'];
  for(let i=0;i<22;i++){
    const h=document.createElement('span'); h.className='heart-drop';
    h.textContent=e[~~(Math.random()*e.length)];
    h.style.cssText=`left:${Math.random()*100}vw;font-size:${.9+Math.random()*1.4}rem;animation-duration:${4+Math.random()*6}s;animation-delay:${-Math.random()*8}s`;
    c.appendChild(h);
  }
}

function voltarParaCaixa() {
  document.querySelector('#video-container video')?.pause();
  ir('page-2');
}

/* ── Botão Sim ── */
document.getElementById('btn-sim').addEventListener('click', () => ir('page-2'));

/* ── Init ── */
function init() {
  criarCorações();
  initBotaoNao();
  initCaixa();
  showPage('page-1');
}
document.readyState==='loading' ? document.addEventListener('DOMContentLoaded',init) : init();
