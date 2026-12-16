const author = document.querySelector('#author')
const year = document.querySelector('#year')
const query = document.querySelector('#query')
const paperType = document.querySelector('#paper-type')
const groups = document.querySelectorAll('.paper-group')
const papers = document.querySelectorAll('#publications .record')
const toggle = document.querySelector('nav button')
const labels = document.querySelectorAll('[data-en]')
for (const label of labels) label.dataset.ko = label.textContent

// Match both languages even after a visitor switches the displayed language.
const searchable = [...papers].map(paper => [...paper.querySelectorAll('strong,.authors')]
  .map(label => label.dataset.ko + ' ' + label.dataset.en).join(' ').toLowerCase())

function filterPapers() {
  const terms = query.value.trim().toLowerCase().split(/\s+/)
  let count = 0
  for (const [i, paper] of papers.entries()) {
    paper.hidden = (paperType.value && paperType.value !== paper.parentElement.dataset.type) ||
      (author.value && !paper.dataset.authors.split(' ').includes(author.value)) ||
      (year.value && year.value !== paper.dataset.year) ||
      terms.some(term => !searchable[i].includes(term))
    if (!paper.hidden) count++
  }
  for (const group of groups) {
    const matches = group.querySelectorAll('.record:not([hidden])').length
    group.hidden = matches === 0
    group.querySelector('h4 b').textContent = matches
  }
  document.querySelector('#count').textContent = count + (document.documentElement.lang === 'ko' ? '편' : count === 1 ? ' paper' : ' papers')
  document.querySelector('#empty').hidden = count !== 0
}

function selectResearcher(id = '') {
  author.value = id
  paperType.value = ''
  query.value = ''
  year.value = ''
  filterPapers()
}

document.querySelector('#reset').onclick = () => selectResearcher()
query.oninput = filterPapers
paperType.onchange = author.onchange = year.onchange = filterPapers
document.querySelector('#filters').hidden = false

function updateProjects() {
  const today = new Date(Date.now() + 9 * 3600000).toISOString().slice(0,10)
  const english = document.documentElement.lang === 'en'
  for (const badge of document.querySelectorAll('[data-end]')) {
    const active = today <= badge.dataset.end && today >= badge.dataset.start
    badge.classList.toggle('active', active)
    badge.textContent = active ? (english ? 'Ongoing' : '진행 중') :
      today < badge.dataset.start ? (english ? 'Upcoming' : '예정') : (english ? 'Completed' : '종료')
  }
}

toggle.onclick = () => {
  const lang = document.documentElement.lang === 'ko' ? 'en' : 'ko'
  document.documentElement.lang = lang
  document.title = 'ETRI-AFL · ' + (lang === 'ko' ? '자율비행연구실' : 'Autonomous Flight Laboratory')
  for (const image of thumbnails) image.alt = lang === 'ko' ? image.dataset.altKo : image.dataset.altEn
  query.placeholder = lang === 'ko' ? '논문 제목 또는 저자 검색' : 'Search by title or author'
  toggle.textContent = lang === 'ko' ? 'EN' : '한국어'
  for (const label of labels) label.textContent = label.dataset[lang]
  filterPapers()
  updateProjects()
}
filterPapers()
updateProjects()

const themeSelector = document.querySelector('#theme')
themeSelector.value = themeMode
themeSelector.onchange = () => {
  themeMode = themeSelector.value
  applyTheme()
  try {
    if (themeMode === 'auto') localStorage.removeItem('afl-theme')
    else localStorage.setItem('afl-theme', themeMode)
  } catch {
    // The current page still works when browser storage is disabled.
  }
}

// Keep direct links and browser history working when switching collections.
const categories = [...document.querySelectorAll('.jump a')]
function showCollection(hash) {
  const selected = categories.find(link => link.hash === hash) || categories[0]
  for (const link of categories) {
    const current = link === selected
    document.querySelector(link.hash).hidden = !current
    if (current) link.setAttribute('aria-current', 'true')
    else link.removeAttribute('aria-current')
  }
}
showCollection(location.hash)
for (const link of document.querySelectorAll('a[href^="#"]')) {
  if (categories.some(item => item.hash === link.hash)) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      if (link.hash === '#publications' && !link.closest('.jump')) selectResearcher(link.dataset.person)
      if (location.hash !== link.hash) history.pushState(null, '', link.hash)
      showCollection(link.hash)
      if (!link.closest('.jump')) document.querySelector('.jump [aria-current]').focus({preventScroll:true})
      document.querySelector('#work').scrollIntoView()
    })
  }
}
window.addEventListener('hashchange', () => {
  if (categories.some(item => item.hash === location.hash)) {
    showCollection(location.hash)
    document.querySelector('#work').scrollIntoView()
  }
})

// Mark the section that is actually in view, including when scrolling manually.
const sectionLinks = [...document.querySelectorAll('.section-links a')]
const sections = sectionLinks.map(link => document.querySelector(link.hash))
let currentSection
function markSection() {
  const top = document.querySelector('header').offsetHeight + 50
  const index = sections.findLastIndex(section => section.getBoundingClientRect().top <= top)
  if (index === currentSection) return
  currentSection = index
  for (const [i, link] of sectionLinks.entries()) {
    if (i === Math.max(0, index)) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
}
window.addEventListener('scroll', markSection, {passive:true})
window.addEventListener('resize', markSection)
markSection()

// Both technology examples and output lists open the same local record.
const detail = document.querySelector('#record-detail')
const records = new Map([...document.querySelectorAll('.record[data-source]')].map(row => [row.dataset.source, row]))
const figure = detail.querySelector('figure')
const zoom = figure.querySelector('button')
const fullImage = zoom.querySelector('img')
const thumbnails = document.querySelectorAll('.paper-figure')
for (const image of thumbnails) image.dataset.altKo = image.alt

zoom.onclick = () => {
  const enlarged = zoom.getAttribute('aria-pressed') !== 'true'
  zoom.setAttribute('aria-pressed', String(enlarged))
  if (enlarged) zoom.scrollIntoView({block:'nearest'})
}

function showFigure(image) {
  figure.hidden = !image
  zoom.setAttribute('aria-pressed', 'false')
  if (!image) {
    fullImage.removeAttribute('src')
    return
  }
  fullImage.src = image.src.replace('/thumb/', '/')
  fullImage.alt = image.alt
  figure.querySelector('figcaption span').textContent = image.alt
  figure.querySelector('cite').textContent = image.dataset.credit
}

function openRecord(row) {
  const section = row.closest('section')
  const category = categories.find(link => link.hash === '#' + section.id)
  const groupTitle = row.closest('.paper-group')?.querySelector('h4 span')
  document.querySelector('#detail-category').textContent = (groupTitle || category.querySelector('span')).textContent
  document.querySelector('#detail-title').textContent = row.querySelector('strong').textContent
  const meta = document.querySelector('#detail-meta')
  meta.replaceChildren()
  for (const item of row.querySelectorAll(':scope > span')) {
    const line = document.createElement('p')
    line.textContent = item.textContent
    meta.append(line)
  }
  showFigure(row.querySelector('.paper-figure'))
  detail.showModal()
  detail.scrollTop = 0
  zoom.scrollLeft = zoom.scrollTop = 0
}
for (const row of records.values()) row.onclick = () => openRecord(row)
for (const button of document.querySelectorAll('.related[data-record]')) {
  button.onclick = () => openRecord(records.get(button.dataset.record))
}

// Keep the output tabs and keyboard targets clear of the header as text scales.
const header = document.querySelector('header')
const headerSize = new ResizeObserver(() => {
  document.documentElement.style.setProperty('--header-height', header.offsetHeight + 'px')
})
headerSize.observe(header)

// Keep playback in the preview area and load only clips the visitor selects.
const demos = document.querySelectorAll('[data-clip]')
for (const button of demos) {
  button.onclick = () => {
    const name = button.dataset.clip
    const clip = document.createElement('video')
    clip.controls = true
    clip.playsInline = true
    clip.muted = true
    clip.setAttribute('aria-labelledby', 'title-' + name)
    if (button.hasAttribute('aria-describedby')) {
      clip.setAttribute('aria-describedby', button.getAttribute('aria-describedby'))
    }
    clip.poster = button.querySelector('img').src
    clip.src = 'demos/' + name + '.mp4?v=4'
    const pauseOthers = () => {
      for (const other of document.querySelectorAll('.demo video')) {
        if (other !== clip) other.pause()
      }
    }
    pauseOthers()
    clip.onplay = pauseOthers
    button.replaceWith(clip)
    clip.focus({preventScroll:true})
    clip.play().catch(() => { /* Native controls remain available. */ })
  }
}
