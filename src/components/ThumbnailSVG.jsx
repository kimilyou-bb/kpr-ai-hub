/* UI mockup SVG illustrations for each agent thumbnail type */

function Document() {
  return (
    <svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
      {/* Window chrome */}
      <rect x="20" y="10" width="200" height="132" rx="8" fill="rgba(255,255,255,0.10)" />
      <rect x="20" y="10" width="200" height="26" rx="8" fill="rgba(255,255,255,0.18)" />
      <rect x="20" y="26" width="200" height="10" fill="rgba(255,255,255,0.18)" />
      {/* Traffic lights */}
      <circle cx="36" cy="23" r="5" fill="rgba(255,100,100,0.65)" />
      <circle cx="50" cy="23" r="5" fill="rgba(255,200,60,0.65)" />
      <circle cx="64" cy="23" r="5" fill="rgba(80,200,80,0.65)" />
      {/* Tab label */}
      <rect x="80" y="17" width="70" height="12" rx="3" fill="rgba(255,255,255,0.15)" />
      <rect x="85" y="21" width="50" height="4" rx="2" fill="rgba(255,255,255,0.5)" />
      {/* Toolbar */}
      <rect x="28" y="42" width="14" height="8" rx="2" fill="rgba(255,255,255,0.2)" />
      <rect x="46" y="42" width="14" height="8" rx="2" fill="rgba(255,255,255,0.2)" />
      <rect x="64" y="42" width="14" height="8" rx="2" fill="rgba(255,255,255,0.2)" />
      <rect x="84" y="42" width="1.5" height="8" rx="0.75" fill="rgba(255,255,255,0.2)" />
      <rect x="90" y="42" width="24" height="8" rx="2" fill="rgba(255,255,255,0.15)" />
      <rect x="118" y="42" width="24" height="8" rx="2" fill="rgba(255,255,255,0.15)" />
      {/* Document title */}
      <rect x="32" y="60" width="120" height="9" rx="3" fill="rgba(255,255,255,0.75)" />
      {/* Text lines */}
      <rect x="32" y="76" width="178" height="4" rx="2" fill="rgba(255,255,255,0.38)" />
      <rect x="32" y="84" width="165" height="4" rx="2" fill="rgba(255,255,255,0.38)" />
      <rect x="32" y="92" width="172" height="4" rx="2" fill="rgba(255,255,255,0.38)" />
      {/* Highlighted block */}
      <rect x="32" y="103" width="178" height="22" rx="4" fill="rgba(255,255,255,0.10)" />
      <rect x="32" y="103" width="4" height="22" rx="2" fill="rgba(255,255,255,0.5)" />
      <rect x="42" y="108" width="130" height="4" rx="2" fill="rgba(255,255,255,0.6)" />
      <rect x="42" y="116" width="100" height="4" rx="2" fill="rgba(255,255,255,0.4)" />
      {/* Bottom action buttons */}
      <rect x="32" y="131" width="52" height="16" rx="5" fill="rgba(255,255,255,0.25)" />
      <rect x="36" y="136" width="38" height="5" rx="2" fill="rgba(255,255,255,0.7)" />
      <rect x="92" y="131" width="52" height="16" rx="5" fill="rgba(255,255,255,0.12)" />
      <rect x="96" y="136" width="38" height="5" rx="2" fill="rgba(255,255,255,0.45)" />
    </svg>
  )
}

function Chart() {
  return (
    <svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
      {/* Window */}
      <rect x="14" y="8" width="212" height="136" rx="8" fill="rgba(255,255,255,0.08)" />
      <rect x="14" y="8" width="212" height="22" rx="8" fill="rgba(255,255,255,0.15)" />
      <rect x="14" y="20" width="212" height="10" fill="rgba(255,255,255,0.15)" />
      <circle cx="28" cy="19" r="4" fill="rgba(255,100,100,0.6)" />
      <circle cx="40" cy="19" r="4" fill="rgba(255,200,60,0.6)" />
      <circle cx="52" cy="19" r="4" fill="rgba(80,200,80,0.6)" />
      {/* Title row */}
      <rect x="24" y="37" width="90" height="6" rx="3" fill="rgba(255,255,255,0.55)" />
      <rect x="160" y="33" width="58" height="16" rx="5" fill="rgba(255,255,255,0.15)" />
      <rect x="166" y="38" width="40" height="5" rx="2" fill="rgba(255,255,255,0.65)" />
      {/* Grid lines */}
      <line x1="38" y1="50" x2="218" y2="50" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
      <line x1="38" y1="65" x2="218" y2="65" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
      <line x1="38" y1="80" x2="218" y2="80" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
      <line x1="38" y1="95" x2="218" y2="95" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
      {/* Bars */}
      <rect x="46"  y="75" width="22" height="35" rx="4" fill="rgba(255,255,255,0.30)" />
      <rect x="76"  y="56" width="22" height="54" rx="4" fill="rgba(255,255,255,0.72)" />
      <rect x="106" y="65" width="22" height="45" rx="4" fill="rgba(255,255,255,0.50)" />
      <rect x="136" y="50" width="22" height="60" rx="4" fill="rgba(255,255,255,0.80)" />
      <rect x="166" y="60" width="22" height="50" rx="4" fill="rgba(255,255,255,0.45)" />
      <rect x="196" y="55" width="14" height="55" rx="4" fill="rgba(255,255,255,0.60)" />
      {/* Baseline */}
      <line x1="38" y1="112" x2="218" y2="112" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5"/>
      {/* X labels */}
      {[46,76,106,136,166,196].map((x,i) => (
        <rect key={i} x={x} y="116" width="22" height="4" rx="2" fill="rgba(255,255,255,0.22)" />
      ))}
      {/* Legend */}
      <rect x="24" y="128" width="10" height="6" rx="2" fill="rgba(255,255,255,0.6)" />
      <rect x="38" y="129" width="45" height="4" rx="2" fill="rgba(255,255,255,0.35)" />
      <rect x="96" y="128" width="10" height="6" rx="2" fill="rgba(255,255,255,0.35)" />
      <rect x="110" y="129" width="40" height="4" rx="2" fill="rgba(255,255,255,0.25)" />
    </svg>
  )
}

function Monitor() {
  return (
    <svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
      <rect x="14" y="8" width="212" height="136" rx="8" fill="rgba(255,255,255,0.07)" />
      <rect x="14" y="8" width="212" height="22" rx="8" fill="rgba(255,255,255,0.14)" />
      <rect x="14" y="20" width="212" height="10" fill="rgba(255,255,255,0.14)" />
      <circle cx="28" cy="19" r="4" fill="rgba(255,100,100,0.6)" />
      <circle cx="40" cy="19" r="4" fill="rgba(255,200,60,0.6)" />
      <circle cx="52" cy="19" r="4" fill="rgba(80,200,80,0.6)" />
      {/* Stat chips */}
      <rect x="24" y="36" width="55" height="22" rx="5" fill="rgba(255,255,255,0.12)" />
      <rect x="30" y="40" width="30" height="7" rx="3" fill="rgba(255,255,255,0.75)" />
      <rect x="30" y="50" width="40" height="4" rx="2" fill="rgba(255,255,255,0.3)" />
      <rect x="86" y="36" width="55" height="22" rx="5" fill="rgba(255,255,255,0.12)" />
      <rect x="92" y="40" width="28" height="7" rx="3" fill="rgba(255,255,255,0.55)" />
      <rect x="92" y="50" width="38" height="4" rx="2" fill="rgba(255,255,255,0.25)" />
      <rect x="148" y="36" width="70" height="22" rx="5" fill="rgba(255,255,255,0.12)" />
      <rect x="154" y="40" width="40" height="7" rx="3" fill="rgba(255,255,255,0.45)" />
      <rect x="154" y="50" width="55" height="4" rx="2" fill="rgba(255,255,255,0.2)" />
      {/* Line chart area fill */}
      <defs>
        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.25)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
        </linearGradient>
      </defs>
      <polygon
        points="24,125 55,108 85,115 110,94 135,100 160,78 188,84 218,66 218,130 24,130"
        fill="url(#areaGrad)"
      />
      {/* Line */}
      <polyline
        points="24,125 55,108 85,115 110,94 135,100 160,78 188,84 218,66"
        fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2.5"
        strokeLinecap="round" strokeLinejoin="round"
      />
      {/* Dots */}
      <circle cx="110" cy="94"  r="4.5" fill="rgba(255,255,255,0.95)" />
      <circle cx="160" cy="78"  r="4.5" fill="rgba(255,255,255,0.95)" />
      <circle cx="218" cy="66"  r="4.5" fill="rgba(255,255,255,0.95)" />
      {/* Tooltip */}
      <rect x="148" y="60" width="60" height="22" rx="4" fill="rgba(255,255,255,0.2)" />
      <rect x="154" y="65" width="35" height="4" rx="2" fill="rgba(255,255,255,0.7)" />
      <rect x="154" y="73" width="25" height="4" rx="2" fill="rgba(255,255,255,0.4)" />
      {/* Baseline */}
      <line x1="24" y1="130" x2="218" y2="130" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
    </svg>
  )
}

function CalendarSVG() {
  return (
    <svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
      <rect x="14" y="8" width="212" height="136" rx="8" fill="rgba(255,255,255,0.08)" />
      {/* Cal header */}
      <rect x="14" y="8" width="212" height="26" rx="8" fill="rgba(255,255,255,0.18)" />
      <rect x="14" y="24" width="212" height="10" fill="rgba(255,255,255,0.18)" />
      <rect x="24" y="16" width="80" height="6" rx="3" fill="rgba(255,255,255,0.65)" />
      <rect x="178" y="13" width="38" height="16" rx="4" fill="rgba(255,255,255,0.2)" />
      <rect x="183" y="17" width="28" height="5" rx="2" fill="rgba(255,255,255,0.6)" />
      {/* Day headers */}
      {['M','T','W','T','F','S','S'].map((_,i) => (
        <rect key={i} x={24 + i*30} y="40" width="22" height="5" rx="2.5" fill="rgba(255,255,255,0.28)" />
      ))}
      {/* Row 1 */}
      {[0,1,2,3,4,5,6].map((i) => {
        const highlights = [1,3,5];
        const fill = highlights.includes(i) ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.08)';
        return <rect key={i} x={24+i*30} y="50" width="22" height="18" rx="4" fill={fill} />
      })}
      {/* Row 2 with event spans */}
      <rect x="24"  y="74" width="22" height="18" rx="4" fill="rgba(255,255,255,0.08)" />
      <rect x="54"  y="74" width="52" height="18" rx="4" fill="rgba(255,255,255,0.32)" />
      <rect x="58"  y="79" width="40" height="5" rx="2" fill="rgba(255,255,255,0.75)" />
      <rect x="112" y="74" width="22" height="18" rx="4" fill="rgba(255,255,255,0.08)" />
      <rect x="144" y="74" width="52" height="18" rx="4" fill="rgba(255,255,255,0.24)" />
      <rect x="148" y="79" width="40" height="5" rx="2" fill="rgba(255,255,255,0.6)" />
      <rect x="204" y="74" width="22" height="18" rx="4" fill="rgba(255,255,255,0.08)" />
      {/* Row 3 */}
      <rect x="24"  y="98" width="52" height="18" rx="4" fill="rgba(255,255,255,0.26)" />
      <rect x="28"  y="103" width="40" height="5" rx="2" fill="rgba(255,255,255,0.65)" />
      <rect x="84"  y="98" width="22" height="18" rx="4" fill="rgba(255,255,255,0.08)" />
      <rect x="114" y="98" width="22" height="18" rx="4" fill="rgba(255,255,255,0.08)" />
      <rect x="144" y="98" width="82" height="18" rx="4" fill="rgba(255,255,255,0.3)" />
      <rect x="148" y="103" width="68" height="5" rx="2" fill="rgba(255,255,255,0.7)" />
      {/* Row 4 */}
      {[0,2,4].map((i) => (
        <rect key={i} x={24+i*30} y="122" width="22" height="16" rx="4" fill="rgba(255,255,255,0.08)" key={`r4-${i}`} />
      ))}
      <rect x="84"  y="122" width="52" height="16" rx="4" fill="rgba(255,255,255,0.2)" />
      <rect x="88"  y="127" width="40" height="4" rx="2" fill="rgba(255,255,255,0.55)" />
    </svg>
  )
}

function Meeting() {
  return (
    <svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
      <rect x="14" y="8" width="212" height="136" rx="8" fill="rgba(255,255,255,0.08)" />
      <rect x="14" y="8" width="212" height="22" rx="8" fill="rgba(255,255,255,0.15)" />
      <rect x="14" y="20" width="212" height="10" fill="rgba(255,255,255,0.15)" />
      <circle cx="28" cy="19" r="4" fill="rgba(255,100,100,0.6)" />
      <circle cx="40" cy="19" r="4" fill="rgba(255,200,60,0.6)" />
      <circle cx="52" cy="19" r="4" fill="rgba(80,200,80,0.6)" />
      {/* Meeting title */}
      <rect x="24" y="36" width="130" height="8" rx="3" fill="rgba(255,255,255,0.65)" />
      <rect x="24" y="48" width="90" height="5" rx="2" fill="rgba(255,255,255,0.3)" />
      {/* Divider */}
      <line x1="24" y1="60" x2="218" y2="60" stroke="rgba(255,255,255,0.12)" strokeWidth="1"/>
      {/* Section: 핵심 결정사항 */}
      <rect x="24" y="66" width="78" height="5" rx="2.5" fill="rgba(255,255,255,0.5)" />
      {[0,1,2].map((i) => {
        const y = 78 + i * 14;
        const checked = i < 2;
        return (
          <g key={i}>
            <rect x="24" y={y} width="11" height="11" rx="2.5"
              fill={checked ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.1)'}
            />
            {checked && (
              <path d={`M${26},${y+5.5} L${29},${y+8} L${34},${y+3}`}
                stroke="rgba(255,255,255,0.9)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            )}
            <rect x="40" y={y+2} width={checked ? 140 : 120} height="4" rx="2"
              fill={`rgba(255,255,255,${checked?0.45:0.3})`}
            />
          </g>
        )
      })}
      {/* Section: 액션 아이템 */}
      <rect x="24" y="124" width="65" height="5" rx="2.5" fill="rgba(255,255,255,0.5)" />
      <rect x="24" y="133" width="11" height="11" rx="2.5" fill="rgba(255,255,255,0.1)" />
      <rect x="40" y="135" width="110" height="4" rx="2" fill="rgba(255,255,255,0.35)" />
      <rect x="160" y="132" width="50" height="13" rx="4" fill="rgba(255,255,255,0.15)" />
      <rect x="164" y="136" width="40" height="4" rx="2" fill="rgba(255,255,255,0.5)" />
    </svg>
  )
}

function Creative() {
  return (
    <svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
      {/* Header */}
      <rect x="14" y="8" width="212" height="20" rx="6" fill="rgba(255,255,255,0.15)" />
      <rect x="24" y="13" width="100" height="6" rx="3" fill="rgba(255,255,255,0.65)" />
      <rect x="188" y="11" width="30" height="14" rx="4" fill="rgba(255,255,255,0.2)" />
      <rect x="192" y="15" width="22" height="4" rx="2" fill="rgba(255,255,255,0.6)" />
      {/* Idea card 1 (featured) */}
      <rect x="14" y="34" width="140" height="44" rx="7" fill="rgba(255,255,255,0.18)" />
      <rect x="14" y="34" width="140" height="12" rx="7" fill="rgba(255,255,255,0.12)" />
      <rect x="14" y="38" width="140" height="7" fill="rgba(255,255,255,0.12)" />
      <rect x="22" y="36" width="6" height="6" rx="1.5" fill="rgba(255,220,100,0.7)" />
      <rect x="32" y="36" width="70" height="5" rx="2" fill="rgba(255,255,255,0.7)" />
      <rect x="22" y="50" width="120" height="3.5" rx="1.75" fill="rgba(255,255,255,0.38)" />
      <rect x="22" y="57" width="100" height="3.5" rx="1.75" fill="rgba(255,255,255,0.38)" />
      <rect x="22" y="66" width="46" height="8" rx="4" fill="rgba(255,255,255,0.2)" />
      <rect x="26" y="69" width="36" height="3" rx="1.5" fill="rgba(255,255,255,0.6)" />
      {/* Idea card 2 */}
      <rect x="162" y="34" width="64" height="44" rx="7" fill="rgba(255,255,255,0.12)" />
      <rect x="168" y="42" width="50" height="5" rx="2.5" fill="rgba(255,255,255,0.55)" />
      <rect x="168" y="51" width="46" height="3.5" rx="1.75" fill="rgba(255,255,255,0.3)" />
      <rect x="168" y="58" width="38" height="3.5" rx="1.75" fill="rgba(255,255,255,0.3)" />
      {/* Arrow */}
      <path d="M156,56 L162,56" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeDasharray="2,2"/>
      {/* Row 2 */}
      <rect x="14"  y="84" width="68" height="36" rx="7" fill="rgba(255,255,255,0.1)" />
      <rect x="20"  y="92" width="50" height="5" rx="2.5" fill="rgba(255,255,255,0.48)" />
      <rect x="20"  y="101" width="42" height="3.5" rx="1.75" fill="rgba(255,255,255,0.27)" />
      <rect x="20"  y="108" width="48" height="3.5" rx="1.75" fill="rgba(255,255,255,0.27)" />
      <rect x="90"  y="84" width="86" height="36" rx="7" fill="rgba(255,255,255,0.16)" />
      <rect x="98"  y="92" width="65" height="5" rx="2.5" fill="rgba(255,255,255,0.6)" />
      <rect x="98"  y="101" width="72" height="3.5" rx="1.75" fill="rgba(255,255,255,0.33)" />
      <rect x="98"  y="108" width="55" height="3.5" rx="1.75" fill="rgba(255,255,255,0.27)" />
      <rect x="184" y="84" width="42" height="36" rx="7" fill="rgba(255,255,255,0.1)" />
      <rect x="190" y="94" width="30" height="4" rx="2" fill="rgba(255,255,255,0.42)" />
      <rect x="190" y="102" width="25" height="4" rx="2" fill="rgba(255,255,255,0.27)" />
      {/* Row 3 */}
      <rect x="14"  y="126" width="110" height="18" rx="5" fill="rgba(255,255,255,0.13)" />
      <rect x="22"  y="131" width="80" height="4" rx="2" fill="rgba(255,255,255,0.5)" />
      <rect x="22"  y="138" width="60" height="3" rx="1.5" fill="rgba(255,255,255,0.3)" />
      <rect x="132" y="126" width="94" height="18" rx="5" fill="rgba(255,255,255,0.1)" />
      <rect x="140" y="131" width="70" height="4" rx="2" fill="rgba(255,255,255,0.4)" />
    </svg>
  )
}

function Risk() {
  return (
    <svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
      <rect x="14" y="8" width="212" height="136" rx="8" fill="rgba(255,255,255,0.07)" />
      <rect x="14" y="8" width="212" height="22" rx="8" fill="rgba(255,255,255,0.13)" />
      <rect x="14" y="20" width="212" height="10" fill="rgba(255,255,255,0.13)" />
      <circle cx="28" cy="19" r="4" fill="rgba(255,100,100,0.6)" />
      <circle cx="40" cy="19" r="4" fill="rgba(255,200,60,0.6)" />
      <circle cx="52" cy="19" r="4" fill="rgba(80,200,80,0.6)" />
      {/* Alert banner */}
      <rect x="24" y="36" width="192" height="28" rx="6" fill="rgba(255,160,60,0.2)" />
      <rect x="24" y="36" width="6" height="28" rx="3" fill="rgba(255,180,60,0.7)" />
      <path d="M40,50 L46,40 L52,50 Z" fill="rgba(255,200,80,0.8)" />
      <rect x="42" y="46" width="3" height="6" rx="1" fill="rgba(255,255,255,0.9)" />
      <rect x="60" y="41" width="90" height="5" rx="2" fill="rgba(255,255,255,0.75)" />
      <rect x="60" y="50" width="130" height="4" rx="2" fill="rgba(255,255,255,0.42)" />
      {/* Risk meter */}
      <rect x="24" y="74" width="192" height="14" rx="7" fill="rgba(255,255,255,0.1)" />
      <rect x="24" y="74" width="130" height="14" rx="7" fill="rgba(255,160,50,0.45)" />
      <circle cx="154" cy="81" r="10" fill="rgba(255,255,255,0.9)" />
      <rect x="158" y="76" width="40" height="5" rx="2" fill="rgba(255,255,255,0.5)" />
      <rect x="158" y="84" width="28" height="4" rx="2" fill="rgba(255,255,255,0.35)" />
      {/* Risk items */}
      {[
        { y: 98,  color: 'rgba(255,90,90,0.75)',  w: 130 },
        { y: 112, color: 'rgba(255,190,50,0.75)', w: 150 },
        { y: 126, color: 'rgba(255,190,50,0.75)', w: 110 },
      ].map((item, i) => (
        <g key={i}>
          <rect x="24" y={item.y} width="8" height="8" rx="2" fill={item.color} />
          <rect x="38" y={item.y+1} width={item.w} height="5" rx="2" fill="rgba(255,255,255,0.48)" />
        </g>
      ))}
      {/* Score badge */}
      <rect x="172" y="96" width="54" height="44" rx="6" fill="rgba(255,100,80,0.18)" />
      <rect x="178" y="104" width="42" height="7" rx="3" fill="rgba(255,180,120,0.8)" />
      <rect x="178" y="116" width="30" height="4" rx="2" fill="rgba(255,180,120,0.5)" />
      <rect x="178" y="124" width="38" height="4" rx="2" fill="rgba(255,180,120,0.35)" />
    </svg>
  )
}

function Checklist() {
  return (
    <svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
      <rect x="14" y="8" width="212" height="136" rx="8" fill="rgba(255,255,255,0.08)" />
      <rect x="14" y="8" width="212" height="22" rx="8" fill="rgba(255,255,255,0.15)" />
      <rect x="14" y="20" width="212" height="10" fill="rgba(255,255,255,0.15)" />
      <circle cx="28" cy="19" r="4" fill="rgba(255,100,100,0.6)" />
      <circle cx="40" cy="19" r="4" fill="rgba(255,200,60,0.6)" />
      <circle cx="52" cy="19" r="4" fill="rgba(80,200,80,0.6)" />
      {/* Progress bar */}
      <rect x="24" y="36" width="192" height="10" rx="5" fill="rgba(255,255,255,0.12)" />
      <rect x="24" y="36" width="120" height="10" rx="5" fill="rgba(255,255,255,0.5)" />
      <rect x="178" y="33" width="38" height="16" rx="5" fill="rgba(255,255,255,0.15)" />
      <rect x="182" y="37" width="28" height="5" rx="2" fill="rgba(255,255,255,0.65)" />
      {/* Checklist items */}
      {[
        { w: 135, done: true  },
        { w: 150, done: true  },
        { w: 120, done: true  },
        { w: 140, done: false },
        { w: 110, done: false },
        { w: 125, done: false },
      ].map((item, i) => {
        const y = 54 + i * 15;
        return (
          <g key={i}>
            <rect x="24" y={y} width="12" height="12" rx="3"
              fill={item.done ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.1)'}
              stroke="rgba(255,255,255,0.25)" strokeWidth="1"
            />
            {item.done && (
              <path d={`M${26.5},${y+6} L${29.5},${y+9} L${35},${y+3.5}`}
                stroke="rgba(255,255,255,0.92)" strokeWidth="1.6" fill="none"
                strokeLinecap="round" strokeLinejoin="round"/>
            )}
            <rect x="42" y={y+3} width={item.w} height="4.5" rx="2"
              fill={`rgba(255,255,255,${item.done?0.48:0.28})`}
            />
            {item.done && (
              <rect x="188" y={y} width="38" height="12" rx="4" fill="rgba(255,255,255,0.12)" />
            )}
            {item.done && (
              <rect x="192" y={y+3} width="28" height="4" rx="2" fill="rgba(255,255,255,0.4)" />
            )}
          </g>
        )
      })}
    </svg>
  )
}

function Presentation() {
  return (
    <svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
      {/* Main slide panel */}
      <rect x="10" y="10" width="155" height="110" rx="7" fill="rgba(255,255,255,0.14)" />
      {/* Slide header */}
      <rect x="10" y="10" width="155" height="20" rx="7" fill="rgba(255,255,255,0.18)" />
      <rect x="10" y="22" width="155" height="8" fill="rgba(255,255,255,0.18)" />
      <circle cx="24" cy="20" r="4" fill="rgba(255,100,100,0.6)" />
      <circle cx="36" cy="20" r="4" fill="rgba(255,200,60,0.6)" />
      <circle cx="48" cy="20" r="4" fill="rgba(80,200,80,0.6)" />
      {/* Slide title */}
      <rect x="20" y="36" width="130" height="8" rx="3" fill="rgba(255,255,255,0.7)" />
      {/* Slide text */}
      <rect x="20" y="50" width="120" height="4" rx="2" fill="rgba(255,255,255,0.35)" />
      <rect x="20" y="58" width="110" height="4" rx="2" fill="rgba(255,255,255,0.35)" />
      <rect x="20" y="66" width="125" height="4" rx="2" fill="rgba(255,255,255,0.35)" />
      {/* Two content boxes */}
      <rect x="20" y="76" width="68" height="34" rx="4" fill="rgba(255,255,255,0.1)" />
      <rect x="26" y="82" width="50" height="4" rx="2" fill="rgba(255,255,255,0.4)" />
      <rect x="26" y="90" width="40" height="3" rx="1.5" fill="rgba(255,255,255,0.25)" />
      <rect x="26" y="97" width="45" height="3" rx="1.5" fill="rgba(255,255,255,0.25)" />
      <rect x="96" y="76" width="60" height="34" rx="4" fill="rgba(255,255,255,0.14)" />
      <rect x="102" y="82" width="45" height="4" rx="2" fill="rgba(255,255,255,0.4)" />
      <rect x="102" y="90" width="38" height="3" rx="1.5" fill="rgba(255,255,255,0.25)" />
      <rect x="102" y="97" width="42" height="3" rx="1.5" fill="rgba(255,255,255,0.25)" />
      {/* Slide number */}
      <rect x="72" y="112" width="26" height="6" rx="3" fill="rgba(255,255,255,0.28)" />
      {/* Script panel */}
      <rect x="172" y="10" width="58" height="110" rx="7" fill="rgba(255,255,255,0.08)" />
      <rect x="178" y="18" width="44" height="6" rx="3" fill="rgba(255,255,255,0.45)" />
      {[26,34,42,50,58].map((y,i) => (
        <rect key={i} x="178" y={y} width={i%2===0?42:34} height="3.5" rx="1.75" fill="rgba(255,255,255,0.22)" />
      ))}
      <line x1="178" y1="66" x2="222" y2="66" stroke="rgba(255,255,255,0.12)" strokeWidth="1"/>
      <rect x="178" y="72" width="44" height="6" rx="3" fill="rgba(255,255,255,0.4)" />
      {[80,88,96,104].map((y,i) => (
        <rect key={i} x="178" y={y} width={i%2===0?40:30} height="3.5" rx="1.75" fill="rgba(255,255,255,0.18)" />
      ))}
      {/* Slide strip at bottom */}
      {[0,1,2,3].map((i) => (
        <rect key={i} x={10+i*38} y="126" width="34" height="22" rx="4" fill={`rgba(255,255,255,${i===0?0.25:0.1})`} />
      ))}
      {/* First strip highlighted */}
      <rect x="10" y="126" width="34" height="3" rx="1.5" fill="rgba(255,255,255,0.5)" />
    </svg>
  )
}

const SVG_MAP = {
  document:     Document,
  chart:        Chart,
  monitor:      Monitor,
  calendar:     CalendarSVG,
  meeting:      Meeting,
  creative:     Creative,
  risk:         Risk,
  checklist:    Checklist,
  presentation: Presentation,
}

export default function ThumbnailSVG({ type }) {
  const Component = SVG_MAP[type] || Document
  return <Component />
}
