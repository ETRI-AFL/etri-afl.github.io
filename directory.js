const authorFilter = document.querySelector('#author')
const yearFilter = document.querySelector('#year')
const papers = document.querySelector('#papers')
const members = document.querySelector('#members')
const ksp = 'https://ksp.etri.re.kr/ksp/'
const language = () => document.documentElement.lang
const local = (ko, en) => language() === 'ko' ? ko : en

function element(tag, text, href) {
  const node = document.createElement(tag)
  node.textContent = text
  if (href) node.href = href
  return node
}

function renderDirectory() {
  const author = authorFilter.value
  const year = yearFilter.value
  authorFilter.replaceChildren(new Option(local('전체 연구자', 'All researchers'), ''))
  yearFilter.replaceChildren(new Option(local('전체 연도', 'All years'), ''))
  members.replaceChildren()
  const byName = ([,a], [,b]) => a[language()].localeCompare(b[language()], language())
  for (const [id, person] of Object.entries(researchers).sort(byName)) {
    const name = person[language()]
    authorFilter.add(new Option(name, id))
    const card = document.createElement('div')
    const link = element('a', name, '#publications')
    link.onclick = () => {
      authorFilter.value = id
      yearFilter.value = ''
      renderPapers()
    }
    card.append(link, element('a', 'KSP ↗', ksp + 'user/' + id))
    members.append(card)
  }
  for (const y of new Set(publications.map(p => p.date.slice(0,4)))) {
    yearFilter.add(new Option(y,y))
  }
  authorFilter.value = author
  yearFilter.value = year
  renderPapers()
}

function renderPapers() {
  const results = publications.filter(p =>
    (!authorFilter.value || p.members.includes(authorFilter.value)) &&
    p.date.startsWith(yearFilter.value))
  papers.replaceChildren()
  document.querySelector('#count').textContent = local(results.length + '편', results.length + ' papers')
  if (!results.length) papers.append(element('p',local('선택한 조건의 논문이 없습니다.', 'No papers match these filters.')))
  let year
  for (const p of results) {
    if (year !== p.date.slice(0,4)) {
      year = p.date.slice(0,4)
      papers.append(element('h3',year))
    }
    const row = document.createElement('div')
    const record = ksp + 'article/read?id=' + p.id
    const doi = 'https://doi.org/' + p.doi
    const links = document.createElement('div')
    if (p.id) links.append(element('a','ETRI KSP ↗',record))
    if (p.doi) links.append(element('a','DOI ↗',doi))
    if (p.url) links.append(element('a','ICLR ↗',p.url))
    links.append(element('a','Google Scholar ↗','https://scholar.google.com/scholar?q=' + encodeURIComponent('"' + p.title + '"')))
    row.append(element('a',p.title,p.url || (p.doi ? doi : record)),element('p',p.authors),
      element('p',p.date.replace('/','.') + ' · ' + p.venue),links)
    papers.append(row)
  }
}
authorFilter.onchange = yearFilter.onchange = renderPapers
document.querySelector('#reset').onclick = () => {
  authorFilter.value = yearFilter.value = ''
  renderPapers()
}
renderDirectory()
