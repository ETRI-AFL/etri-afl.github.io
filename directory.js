const author = document.querySelector('#author')
const year = document.querySelector('#year')
const papers = document.querySelectorAll('#publications .record')
const toggle = document.querySelector('nav button')
const labels = document.querySelectorAll('[data-en]')
for (const label of labels) label.dataset.ko = label.textContent

function filterPapers() {
  let count = 0
  for (const paper of papers) {
    paper.hidden = (author.value && !paper.dataset.authors.split(' ').includes(author.value)) ||
      (year.value && year.value !== paper.dataset.year)
    if (!paper.hidden) count++
  }
  document.querySelector('#count').textContent = count + (document.documentElement.lang === 'ko' ? '편' : ' papers')
  document.querySelector('#empty').hidden = count !== 0
}

function selectResearcher(id = '') {
  author.value = id
  year.value = ''
  filterPapers()
}

for (const link of document.querySelectorAll('a[href="#publications"]')) {
  link.addEventListener('click', () => selectResearcher(link.dataset.person))
}
document.querySelector('#reset').onclick = () => selectResearcher()
author.onchange = year.onchange = filterPapers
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
  toggle.textContent = lang === 'ko' ? 'EN' : '한국어'
  for (const label of labels) label.textContent = label.dataset[lang]
  for (const portrait of document.querySelectorAll('#members .portrait')) {
    portrait.setAttribute('aria-label', portrait.nextElementSibling.textContent + ' · ETRI KSP')
  }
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
