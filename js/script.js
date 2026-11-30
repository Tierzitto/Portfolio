const estado = {
  cursos: [],
  projetos: [],
  eventos: []
}

async function carregarTudo() {
  const [
    apresentacao,
    formacao,
    cursos,
    projetos,
    trabalhos,
    eventos,
    experiencia,
    competencias,
    links
  ] = await Promise.all([
    fetch('./data/apresentacao.json').then(r => r.json()),
    fetch('./data/formacao.json').then(r => r.json()),
    fetch('./data/cursos.json').then(r => r.json()),
    fetch('./data/projetos.json').then(r => r.json()),
    fetch('./data/trabalhos.json').then(r => r.json()),
    fetch('./data/eventos.json').then(r => r.json()),
    fetch('./data/experiencia.json').then(r => r.json()),
    fetch('./data/competencias.json').then(r => r.json()),
    fetch('./data/links.json').then(r => r.json())
  ])

  estado.cursos = cursos
  estado.projetos = projetos
  estado.eventos = eventos

  renderApresentacao(apresentacao)
  renderFormacao(formacao)
  montarFiltrosCursos(cursos)
  renderCursos(cursos, 'todos')
  montarFiltrosProjetos(projetos)
  renderProjetos(projetos)
  renderTrabalhos(trabalhos)
  montarFiltrosEventos(eventos)
  renderEventos(eventos, 'todos')
  renderExperiencia(experiencia)
  renderCompetencias(competencias)
  renderLinks(links)
  iniciarModalProjeto()
  iniciarNavbar()
}

function obterSaudacao() {
  const hora = new Date().getHours()
  if (hora >= 5 && hora < 12) return '☀️ Bom dia!'
  if (hora >= 12 && hora < 18) return '🌤️ Boa tarde!'
  return '🌙 Boa noite!'
}

function renderApresentacao(dados) {
  document.getElementById('hero-nome').textContent = dados.nome
  document.getElementById('hero-titulo').textContent = dados.titulo
  document.getElementById('hero-bio').textContent = dados.bio
  document.getElementById('nav-nome').textContent = dados.nome.split(' ')[0].toLowerCase()
  document.getElementById('footer-nome').textContent = dados.nome
  document.getElementById('footer-ano').textContent = new Date().getFullYear()
  document.title = 'Portfólio | ' + dados.nome
  document.getElementById('saudacao').textContent = obterSaudacao()

  const highlightsEl = document.getElementById('hero-highlights')
  highlightsEl.innerHTML = `
    <div class="hero-highlight-item"><strong>Formação atual:</strong> ${dados.formacaoAtual || ''}</div>
    <div class="hero-highlight-item"><strong>Objetivos:</strong> ${dados.objetivos || ''}</div>
    <div class="hero-highlight-item"><strong>Áreas de interesse:</strong> ${dados.areasInteresse || ''}</div>
  `

  const contEl = document.getElementById('hero-contatos')
  contEl.innerHTML = ''
  for (const c of dados.contatos) {
    const a = document.createElement('a')
    a.href = c.href
    a.className = 'hero-contato-item'
    a.target = '_blank'
    a.rel = 'noopener'
    a.innerHTML = `<i class="bi ${c.icone}"></i>${c.texto}`
    contEl.appendChild(a)
  }
}

function renderFormacao(lista) {
  const el = document.getElementById('timeline-formacao')
  el.innerHTML = ''
  lista.forEach((f, i) => {
    const div = document.createElement('div')
    div.className = 'timeline-item'
    div.style.animationDelay = (i * 0.1) + 's'
    div.innerHTML = `
      <div class="timeline-card">
        <p class="timeline-period"><i class="bi bi-calendar3"></i>${f.periodo}</p>
        <h3 class="timeline-title">${f.titulo}</h3>
        <p class="timeline-org"><i class="bi bi-building"></i>${f.org}</p>
        ${f.desc ? `<p class="timeline-desc">${f.desc}</p>` : ''}
      </div>`
    el.appendChild(div)
  })
}

function renderExperiencia(lista) {
  const el = document.getElementById('timeline-experiencia')
  el.innerHTML = ''

  if (lista.length === 0) {
    el.innerHTML = '<p class="empty-msg">Nenhuma experiência cadastrada.</p>'
    return
  }

  lista.forEach((e, i) => {
    const div = document.createElement('div')
    div.className = 'timeline-item'
    div.style.animationDelay = (i * 0.1) + 's'
    div.innerHTML = `
      <div class="timeline-card">
        <p class="timeline-period"><i class="bi bi-calendar3"></i>${e.periodo}</p>
        <h3 class="timeline-title">${e.cargo}</h3>
        <p class="timeline-org"><i class="bi bi-building"></i>${e.empresa}</p>
        ${e.desc ? `<p class="timeline-desc">${e.desc}</p>` : ''}
      </div>`
    el.appendChild(div)
  })
}

function montarFiltrosCursos(cursos) {
  const bar = document.getElementById('filtro-cursos')
  bar.innerHTML = '<button class="filter-btn active" data-filter="todos">Todos</button>'

  const cats = [...new Set(cursos.map(c => c.categoria))]
  cats.forEach(cat => {
    const btn = document.createElement('button')
    btn.className = 'filter-btn'
    btn.dataset.filter = cat
    btn.textContent = cat
    bar.appendChild(btn)
  })

  bar.addEventListener('click', function (e) {
    const btn = e.target.closest('.filter-btn')
    if (!btn) return
    bar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'))
    btn.classList.add('active')
    renderCursos(estado.cursos, btn.dataset.filter)
  })
}

function renderCursos(lista, filtro = 'todos') {
  const grid = document.getElementById('cursos-grid')
  grid.innerHTML = ''

  lista.forEach((c, i) => {
    if (filtro !== 'todos' && c.categoria !== filtro) return
    const card = document.createElement('div')
    card.className = 'curso-card'
    card.style.animationDelay = (i * 0.06) + 's'
    card.innerHTML = `
      <span class="curso-categoria">${c.categoria}</span>
      <p class="curso-nome">${c.nome}</p>
      ${c.instituicao ? `<p class="curso-instituicao"><i class="bi bi-award"></i>${c.instituicao}</p>` : ''}
      <div class="curso-meta">
        ${c.carga ? `<span><i class="bi bi-clock"></i>${c.carga}</span>` : ''}
        ${c.ano ? `<span><i class="bi bi-calendar-check"></i>${c.ano}</span>` : ''}
      </div>`
    grid.appendChild(card)
  })
}

function montarFiltrosProjetos(projetos) {
  const bar = document.getElementById('filtro-projetos')
  bar.innerHTML = '<button class="filter-btn active" data-filter="todos">Todos</button>'

  const cats = [...new Set(projetos.map(p => p.categoria))]
  cats.forEach(cat => {
    const btn = document.createElement('button')
    btn.className = 'filter-btn'
    btn.dataset.filter = cat
    btn.textContent = cat
    bar.appendChild(btn)
  })

  bar.addEventListener('click', function (e) {
    const btn = e.target.closest('.filter-btn')
    if (!btn) return
    bar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'))
    btn.classList.add('active')
    filtrarProjetos()
  })

  document.getElementById('busca-projetos').addEventListener('input', filtrarProjetos)
}

function filtrarProjetos() {
  const termo = document.getElementById('busca-projetos').value.toLowerCase().trim()
  const filtro = document.querySelector('#filtro-projetos .filter-btn.active').dataset.filter

  const resultado = estado.projetos.filter(p => {
    const passaCategoria = filtro === 'todos' || p.categoria === filtro
    const skillsTexto = [...(p.hardSkills || []), ...(p.softSkills || [])]
      .map(s => s.nome)
      .join(' ')
      .toLowerCase()
    const passaBusca =
      termo === '' ||
      p.nome.toLowerCase().includes(termo) ||
      p.desc.toLowerCase().includes(termo) ||
      (p.funcao && p.funcao.toLowerCase().includes(termo)) ||
      skillsTexto.includes(termo)
    return passaCategoria && passaBusca
  })

  renderProjetos(resultado)
}

function renderProjetos(lista) {
  const grid = document.getElementById('projetos-grid')
  const vazio = document.getElementById('projetos-vazio')
  grid.innerHTML = ''

  if (lista.length === 0) {
    vazio.style.display = 'flex'
    return
  }
  vazio.style.display = 'none'

  lista.forEach((p, i) => {
    const card = document.createElement('div')
    card.className = 'projeto-card'
    card.style.animationDelay = (i * 0.07) + 's'

    const tagsHTML = p.tecnologias.map(t => `<span class="projeto-tag">${t}</span>`).join('')
    const linksHTML = p.links
      .map(l => `<a href="${l.url}" class="projeto-link" target="_blank" rel="noopener"><i class="bi ${l.icone}"></i>${l.texto}</a>`)
      .join('')

    card.innerHTML = `
      <div class="projeto-thumb">${p.imagem ? `<img src="${p.imagem}" alt="${p.nome}">` : (p.emoji || '💻')}</div>
      <div class="projeto-body">
        <div class="projeto-meta">
          <span class="projeto-categoria">${p.categoria}</span>
          ${p.funcao ? `<span class="projeto-funcao"><i class="bi bi-person-badge"></i> ${p.funcao}</span>` : ''}
        </div>
        <h3 class="projeto-nome">${p.nome}</h3>
        <p class="projeto-desc">${p.desc}</p>
        <div class="projeto-tags">${tagsHTML}</div>
        <div class="projeto-links">
          <button type="button" class="projeto-link projeto-detalhes-btn" data-projeto-id="${p.id}">
            <i class="bi bi-arrows-fullscreen"></i>Ver detalhes
          </button>
          ${linksHTML}
        </div>
      </div>`

    card.addEventListener('click', e => {
      if (e.target.closest('a')) return
      abrirModalProjeto(p.id)
    })

    grid.appendChild(card)
  })
}

function iniciarModalProjeto() {
  const modal = document.getElementById('projeto-modal')
  const closeBtn = document.getElementById('modal-close')

  closeBtn.addEventListener('click', fecharModalProjeto)
  modal.addEventListener('click', e => {
    if (e.target === modal) fecharModalProjeto()
  })
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('open')) fecharModalProjeto()
  })
}

function abrirModalProjeto(id) {
  const p = estado.projetos.find(item => item.id === id)
  if (!p) return

  const modal = document.getElementById('projeto-modal')
  const content = document.getElementById('modal-content')

  const tagsHTML = p.tecnologias.map(t => `<span class="projeto-tag">${t}</span>`).join('')
  const linksHTML = p.links
    .map(l => `<a href="${l.url}" class="projeto-link" target="_blank" rel="noopener"><i class="bi ${l.icone}"></i>${l.texto}</a>`)
    .join('')
  const renderSkillItems = (lista, icone) => (lista || [])
    .map(s => {
      const origem = s.comoAdquiri || s.detalhe || ''
      return `<li><i class="bi ${icone}"></i><div><strong>${s.nome}</strong>${origem ? `<span><em class="skill-origem-label">Como adquiri:</em> ${origem}</span>` : ''}</div></li>`
    })
    .join('')
  const hardSkillsHTML = renderSkillItems(p.hardSkills, 'bi-check2-circle')
  const softSkillsHTML = renderSkillItems(p.softSkills, 'bi-stars')

  content.innerHTML = `
    ${p.imagem ? `<div class="modal-thumb"><img src="${p.imagem}" alt="${p.nome}"></div>` : ''}
    <div class="projeto-meta">
      <span class="projeto-categoria">${p.categoria}</span>
      ${p.funcao ? `<span class="projeto-funcao"><i class="bi bi-person-badge"></i> Função: ${p.funcao}</span>` : ''}
    </div>
    <h3 class="modal-title" id="modal-titulo">${p.nome}</h3>
    <p class="modal-lead">${p.desc}</p>

    <div class="modal-details-grid">
      ${p.problema ? `<div class="modal-detail-block"><h4><i class="bi bi-exclamation-circle"></i> Problema Identificado</h4><p>${p.problema}</p></div>` : ''}
      ${p.solucao ? `<div class="modal-detail-block"><h4><i class="bi bi-lightbulb"></i> Solução Desenvolvida</h4><p>${p.solucao}</p></div>` : ''}
      ${p.metodologia ? `<div class="modal-detail-block"><h4><i class="bi bi-diagram-3"></i> Metodologia Aplicada</h4><p>${p.metodologia}</p></div>` : ''}
      ${p.desafios ? `<div class="modal-detail-block"><h4><i class="bi bi-tools"></i> Desafios Técnicos</h4><p>${p.desafios}</p></div>` : ''}
      ${p.resultados ? `<div class="modal-detail-block"><h4><i class="bi bi-graph-up-arrow"></i> Resultados Obtidos</h4><p>${p.resultados}</p></div>` : ''}
    </div>

    ${(hardSkillsHTML || softSkillsHTML) ? `
      <div class="modal-skills-grid">
        ${hardSkillsHTML ? `<div class="modal-detail-block"><h4><i class="bi bi-cpu"></i> Hard Skills Adquiridas</h4><ul class="modal-skills-list">${hardSkillsHTML}</ul></div>` : ''}
        ${softSkillsHTML ? `<div class="modal-detail-block"><h4><i class="bi bi-people"></i> Soft Skills Adquiridas</h4><ul class="modal-skills-list">${softSkillsHTML}</ul></div>` : ''}
      </div>
    ` : ''}

    <div class="modal-tech">
      <h4>Tecnologias Utilizadas</h4>
      <div class="projeto-tags">${tagsHTML}</div>
    </div>

    ${linksHTML ? `<div class="modal-links">${linksHTML}</div>` : ''}
  `

  modal.classList.add('open')
  modal.setAttribute('aria-hidden', 'false')
  document.body.style.overflow = 'hidden'
}

function fecharModalProjeto() {
  const modal = document.getElementById('projeto-modal')
  modal.classList.remove('open')
  modal.setAttribute('aria-hidden', 'true')
  document.body.style.overflow = ''
}

function renderTrabalhos(lista) {
  const grid = document.getElementById('trabalhos-grid')
  grid.innerHTML = ''

  lista.forEach((t, i) => {
    const card = document.createElement('div')
    card.className = 'trabalho-card'
    card.style.animationDelay = (i * 0.08) + 's'
    card.innerHTML = `
      <span class="curso-categoria">${t.tipo}</span>
      <h3 class="trabalho-titulo">${t.titulo}</h3>
      <p class="trabalho-resumo">${t.resumo}</p>
      ${t.resultados ? `<p class="trabalho-resultados"><strong>Resultados:</strong> ${t.resultados}</p>` : ''}
      ${t.link ? `<a href="${t.link}" class="projeto-link" target="_blank" rel="noopener"><i class="bi bi-box-arrow-up-right"></i>Acessar trabalho</a>` : ''}
    `
    grid.appendChild(card)
  })
}

function montarFiltrosEventos(eventos) {
  const bar = document.getElementById('filtro-eventos')
  bar.innerHTML = '<button class="filter-btn active" data-filter="todos">Todos</button>'

  const cats = [...new Set(eventos.map(ev => ev.categoria))]
  cats.forEach(cat => {
    const btn = document.createElement('button')
    btn.className = 'filter-btn'
    btn.dataset.filter = cat
    btn.textContent = cat
    bar.appendChild(btn)
  })

  bar.addEventListener('click', function (e) {
    const btn = e.target.closest('.filter-btn')
    if (!btn) return
    bar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'))
    btn.classList.add('active')
    renderEventos(estado.eventos, btn.dataset.filter)
  })
}

function renderEventos(lista, filtro = 'todos') {
  const grid = document.getElementById('eventos-grid')
  grid.innerHTML = ''

  lista.forEach((ev, i) => {
    if (filtro !== 'todos' && ev.categoria !== filtro) return
    const card = document.createElement('div')
    card.className = 'evento-card'
    card.style.animationDelay = (i * 0.08) + 's'
    const destaquesHTML = (ev.destaques || []).map(d => `<li>${d}</li>`).join('')

    card.innerHTML = `
      <div class="evento-header">
        <span class="curso-categoria">${ev.categoria}</span>
        <span class="evento-periodo"><i class="bi bi-calendar3"></i>${ev.periodo}</span>
      </div>
      <h3 class="evento-nome">${ev.nome}</h3>
      <p class="evento-participacao"><i class="bi bi-person-badge"></i>${ev.participacao}</p>
      ${ev.local ? `<p class="evento-local"><i class="bi bi-geo-alt"></i>${ev.local}</p>` : ''}
      <p class="evento-desc">${ev.descricao}</p>
      ${destaquesHTML ? `<ul class="evento-destaques">${destaquesHTML}</ul>` : ''}
    `
    grid.appendChild(card)
  })
}

function renderCompetencias(dados) {
  renderSkills('skills-tecnicas', dados.tecnicas)
  renderSkills('skills-soft', dados.soft)
}

function renderSkills(elId, lista) {
  const container = document.getElementById(elId)
  container.innerHTML = ''
  lista.forEach((s, i) => {
    const card = document.createElement('div')
    card.className = 'skill-card'
    card.style.animationDelay = (i * 0.05) + 's'
    card.innerHTML = `<i class="bi ${s.icone}"></i>${s.nome}`
    container.appendChild(card)
  })
}

function renderLinks(lista) {
  const grid = document.getElementById('links-grid')
  grid.innerHTML = ''
  lista.forEach((l, i) => {
    const card = document.createElement('a')
    card.href = l.url
    card.target = '_blank'
    card.rel = 'noopener'
    card.className = 'link-card'
    card.style.animationDelay = (i * 0.08) + 's'
    card.innerHTML = `
      <div class="link-icon"><i class="bi ${l.icone}"></i></div>
      <div class="link-info">
        <p class="link-plataforma">${l.plataforma}</p>
        <p class="link-handle">${l.handle}</p>
      </div>
      <p class="link-arrow"><i class="bi bi-arrow-up-right"></i> Acessar</p>`
    grid.appendChild(card)
  })
}

function iniciarNavbar() {
  const navbar = document.getElementById('navbar')
  const toggle = document.getElementById('navToggle')
  const menu = document.getElementById('navMenu')
  const navLinks = document.querySelectorAll('.nav-link[data-section]')

  window.addEventListener('scroll', function () {
    if (window.scrollY > 40) navbar.classList.add('scrolled')
    else navbar.classList.remove('scrolled')
  }, { passive: true })

  toggle.addEventListener('click', function () {
    const aberto = menu.classList.toggle('open')
    toggle.classList.toggle('open', aberto)
    toggle.setAttribute('aria-expanded', aberto)
  })

  menu.addEventListener('click', function (e) {
    if (e.target.classList.contains('nav-link')) {
      menu.classList.remove('open')
      toggle.classList.remove('open')
    }
  })

  const secoes = document.querySelectorAll('.section, .hero-section')
  const observer = new IntersectionObserver(function (entries) {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        const id = entry.target.id
        navLinks.forEach(link => link.classList.toggle('active', link.dataset.section === id))
      }
    }
  }, { rootMargin: '-40% 0px -55% 0px' })

  secoes.forEach(s => observer.observe(s))
}

document.addEventListener('DOMContentLoaded', carregarTudo)
