// Illustrative geometry only. Positions and tracks are not flight logs.
;(() => {
  const root = document.querySelector('.explorer')
  const panels = [...root.querySelectorAll('article')]
  const cyan = '#51e4f1', gold = '#ffcb67', white = '#e2f7ff'
  const line = (d, color = cyan, width = 3, dash = '') =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash || 'none'}" stroke-linecap="round" stroke-linejoin="round"/>`
  const dot = (x,y,r,color,fill = color) =>
    `<circle cx="${x}" cy="${y}" r="${r}" stroke="${color}" fill="${fill}"/>`
  const repeat = (n, fn) => Array.from({length:n},(_,i)=>fn(i)).join('')
  const at = (x,y,content,scale=1) => `<g transform="translate(${x} ${y}) scale(${scale})">${content}</g>`
  function drone(x,y,s=1) {
    const motor = '<ellipse rx="18" ry="4" fill="#62e3f6" fill-opacity=".25" stroke="#a9f4ff"/><rect x="-4" y="1" width="8" height="8" rx="2" fill="#eafaff"/>'
    return at(x,y, line('M-39 -9L34 5M-34 5L39 -9',white,5)+
      at(-39,-15,motor)+at(39,-15,motor)+at(-34,0,motor)+at(34,0,motor)+
      line('M-14 3L-20 19H-26M14 3L20 19H26',white,3)+
      '<path d="M-24 -6L-12 -14H12L24 -6L16 7H-16Z" fill="#f4fbff"/><rect x="-13" y="-5" width="26" height="17" rx="5" fill="#10263b" stroke="#cee8fb"/>'+dot(0,3,5,cyan,'#13647c')+dot(1,2,1,white),s)
  }
  function tree(x,y,s=1) {
    return at(x,y,`<ellipse rx="37" ry="9" fill="#092038" opacity=".5"/>
      <path d="M-4 0V-48H4V0" fill="#558491"/>
      <path d="M0 -110L-24 -65H-15L-34 -38H-20L-43 -14L0 -7L42 -14L20 -38H34L15 -65H24Z" fill="#227377"/>
      <path d="M0 -110L-24 -65L0 -59L-15 -65L-34 -38L0 -30L-20 -38L-43 -14L0 -7" fill="#369792"/>
      <path d="M0 -59L24 -65M0 -30L34 -38" stroke="#123f50" stroke-width="3"/>`,s)
  }
  const human = dot(0,-55,7,gold)+line('M-10 0L-5 -26L-9 -41M10 0L5 -26L9 -41','#cdedf3',6)+
    line('M-15 -25L-10 -43H10L15 -25',gold,5)+line('M0 -43V-26',gold,17)
  const forest = repeat(14,i=>tree(i*48-10,168+14*Math.sin(i),.6+.35*Math.cos(i*5)))+
    '<path fill="#103245" d="M0 160Q120 120 325 175T600 155V360H0Z"/>'+
    repeat(8,i=>line(`M0 ${200+23*i}q150 -50 300 0t300 -5`,'#1b4957',1))+
    tree(69,253,1.35)+tree(243,220,.92)+tree(490,214,1.22)+tree(562,304,1.66)+tree(319,306,.87)+tree(142,335,1.25)
  const sight = '<path d="M142 88L340 278L480 278L463 151Z" fill="#50dff2" fill-opacity=".14"/>'+
    line('M142 88L340 278H480L463 151Z',cyan,1.6,'6 5')+drone(142,85,1.12)
  const markers = [[104,110],[204,201],[290,94],[411,228],[510,110]]
  const target = (x,y) => at(x,y,dot(0,0,17,gold,'none')+dot(0,0,6,gold)+line('M-25 0H-13M13 0H25M0 -25V-13M0 13V25',gold,2))
  const map = repeat(12,i=>line(`M-20 ${88+i*19} C130 ${-70+i*24} 320 ${303+i*10} 620 ${20+i*22}`,'#214359',1.5))
  const scenes = [
    () => {
      const rotor = '<ellipse rx="69" ry="19" stroke="#a4c5d9" stroke-width="2" fill="#24465d"/>'+
        line('M-55 8L55 -8',white,5)+dot(0,0,7,white,'#36536b')
      const board = '<path d="M-55 0L-28 -15H55L28 0V6H-55Z" fill="#735123" stroke="#ffcb67" stroke-width="2"/>'+
        line('M-22 -8h22m13 0h15',gold,5)+repeat(5,i=>dot(i*10-33,3,1.4,gold))
      return line('M263 52V270M337 52V270','#93b4c9',1.5,'4 6')+
        line('M151 118L449 198M449 118L151 198',white,12)+
        line('M151 118L449 198M449 118L151 198','#648299',5)+
        [[151,109],[449,109],[151,189],[449,189]].map(([x,y])=>at(x,y,rotor)).join('')+
        line('M261 177L210 295H188M339 177L390 295H412',white,7)+
        '<path d="M226 155L256 130H374V163L344 187H226Z" fill="#3c627a" stroke="#dcf6ff" stroke-width="3"/>'+
        line('M226 155H344L374 130M344 155V187',white,2)+
        repeat(7,i=>line('M'+(248+i*11)+' 167v8',white,3))+
        at(300,51,board)+at(300,94,board)+
        at(300,235,'<rect x="-45" y="-16" width="90" height="32" rx="10" fill="#0e5266" stroke="#51e4f1" stroke-width="3"/>'+
          line('M-42 0H42',cyan,5))+
        at(300,292,'<rect x="-31" y="-23" width="62" height="46" rx="10" stroke="#51e4f1" stroke-width="3" fill="#133a4f"/>'+
          dot(0,0,16,cyan,'#081e32')+dot(0,0,9,cyan,'#146c82')+dot(4,-4,3,white))
    },
    () => forest+sight+at(408,258,human,1.25)+line('M390 169H379V188M425 169H437V188M379 245V264H390M425 264H437V245',gold,4),
    () => forest+tree(407,267,1.04)+sight+
      repeat(9,i=>line(`M144 90L${402-i*4} ${163+i*11}`,gold,.85))+
      repeat(12,i=>repeat(i+2,j=>dot(407+(j/(i+1)-.5)*(6+i*7),163+8*i-Math.abs(j-(i+1)/2),2,gold)))+
      line('M407 254V266',gold,3,'1 5'),
    () => map+markers.map(([x,y])=>line(`M304 162L${x} ${y}`,gold,1.7,'4 6')+tree(x,y,.65)+dot(x,y,5,gold)).join('')+
      line('M45 305Q132 224 222 260T304 162',cyan,4)+dot(45,305,6,cyan)+
      [48,88,132].map(r=>dot(304,162,r,'#56daee70','none')).join('')+drone(304,162,.83),
    () => map+markers.map(([x,y])=>dot(x,y,46,gold,'#ffbd4715')+tree(x,y,.55)).join('')+
      line('M60 278L535 56','#acc4d6',2,'5 8')+line('M60 278Q165 305 237 266T327 174Q350 134 391 109L471 58Q495 44 535 56',cyan,4)+
      drone(60,278,.76)+dot(535,56,10,white,cyan),
    () => {
      const points=[[52,266],[172,93],[292,218],[420,76],[550,175]]
      return map+line('M'+points.join('L'),gold,2,'6 7')+
        line('M52 266C104 210 104 93 172 93S224 218 292 218S348 76 420 76S500 161 550 175',cyan,4)+
        points.map(([x,y])=>dot(x,y,7,gold,'#183148')).join('')+drone(292,218,.88)
    },
    () => map+line('M39 72H561V298H39ZM213 72V298M387 72V298',gold,2,'8 5')+
      repeat(3,i=>at(126+174*i,0,line('M-60 98V267H-20V98H20V267H60V98',cyan,3)+drone(i*40-60,136+i*49,.65))),
    () => {
      const ground = repeat(40,i=>repeat(23,j=>dot(60+i*9+j*6,167+j*6-i*.55+15*Math.sin(i*.21+j*.14),1.25,cyan)))
      return ground+[[134,185],[263,198],[380,170],[473,222],[331,268],[204,255]].map(([x,y],i)=>
        repeat(240,j=>{
          const h=j*.42, r=h<22?3:(104-h)*.34
          return dot(x+r*Math.cos(j*2.4),y-h+r*.31*Math.sin(j*2.4),1.24,gold)
        })).join('')
    },
    () => map+line('M44 290Q22 186 155 215T306 145M62 89Q157 23 215 77T357 66',cyan,3,'7 6')+
      drone(215,77,.58)+drone(155,215,.58)+target(306,145)+line('M324 145L381 108H410',gold,2)+
      at(403,72,'<rect width="157" height="195" rx="9" fill="#102d41" stroke="#ffcb67" stroke-width="2"/>'+tree(36,137,.86)+tree(123,119,.75)+at(82,163,human,1.5))
  ]
  const controls = document.createElement('div')
  controls.className = 'tech-controls'
  function select(index) {
    panels.forEach((panel,i) => {
      panel.hidden = i !== index
      controls.children[i].setAttribute('aria-pressed',i === index)
    })
  }
  panels.forEach((panel,i) => {
    const button = document.createElement('button')
    button.type = 'button'
    button.id = 'choose-' + panel.id
    panel.setAttribute('aria-labelledby',button.id)
    button.setAttribute('aria-controls',panel.id)
    const title = panel.querySelector('h3')
    button.textContent = title.textContent
    button.dataset.en = title.dataset.en
    title.hidden = true
    controls.append(button)
    button.onclick = () => select(i)
    panel.querySelector('.diagram').insertAdjacentHTML('afterbegin',
      `<svg viewBox="0 0 600 350" aria-hidden="true">${scenes[i]()}</svg>`)
  })
  root.prepend(controls)
  select(0)
})()
