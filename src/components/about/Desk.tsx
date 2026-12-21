// A two-ink drawing. The desktop uses the same projection for the keyboard,
// notebook and loose objects. The monitor repeats the hero knot in outline.
import { useId } from 'react'

export default function Desk() {
  const id = useId()
  const hatch = 'url(#' + id + ')'
  const dots = 'url(#' + id + '-dots)'
  const paper = 'var(--sheet)'
  const ink = 'var(--ink)'
  const colour = 'var(--tint)'
  const knot =
    Array.from({ length: 121 }, (_, i) => {
      const t = (i * Math.PI) / 60
      return (
        (i ? 'L' : 'M') +
        (Math.sin(t) + 2 * Math.sin(t * 2)).toFixed(3) +
        ' ' +
        (Math.cos(t) - 2 * Math.cos(t * 2)).toFixed(3)
      )
    }).join('') + 'Z'

  return (
    <svg
      viewBox="0 0 670 490"
      aria-label="Ink drawing of a desk with a trefoil model on the monitor, a notebook, a coffee mug and a plant."
      role="img"
      stroke={ink}
      strokeWidth="2.3"
      fill={paper}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        <pattern id={id} width="5" height="5" patternUnits="userSpaceOnUse">
          <path d="M-1 1L1 -1 M0 5L5 0 M4 6L6 4" strokeWidth="1" />
        </pattern>
        <pattern id={id + '-dots'} width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="2.5" cy="2.5" r=".85" stroke="none" fill={ink} />
        </pattern>
      </defs>
      <path d="M30 306L448 467L651 334L233 173Z" stroke="none" fill={dots} />
      <path d="M26 288L444 448L629 327V341L444 462L26 302Z" fill={colour} />
      <path d="M444 448L629 327V341L444 462Z" fill={ink} />
      <path d="M26 288L211 167L629 327L444 448Z" />
      <path d="M222 249l147 57 90-57-147-58Z" stroke="none" fill={dots} />
      {/* Stand */}
      <path d="M253 269l99 37 57-36v-6l-99-32-57 31Z" fill={ink} />
      <path d="M253 263l99 37 57-36-99-37Z" fill={colour} />
      <path d="M294 256l51 19 23-12V177l-52-15v79Z" fill={hatch} />
      <path d="M294 256l51 19 16-13v-85l-50-18v84Z" />
      <path d="M309 244l51 20v-82l-51-19Z" fill={ink} />
      <path d="M387 282C408 309 444 280 468 303S455 367 449 369M243 296C217 270 227 248 259 246" fill="none" />
      {/* Display chassis */}
      <g transform="matrix(1 .38 0 1 198 27)">
        <path d="M0 11L12 0H275Q282 0 282 8V166L270 178H8Z" fill={colour} />
        <path d="M267 18L282 6V166L267 178Z" fill={hatch} />
        <rect y="10" width="270" height="170" rx="8" />
        <rect x="8" y="18" width="254" height="142" rx="3" fill={ink} />
        <g stroke={paper} strokeWidth=".8" fill="none">
          <path d="M10 33H261M236 34V158M25 34V158M26 148H235" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <path key={i} d={`M14 ${44 + i * 12}h5v5h-5z M242 ${44 + i * 12}h13`} />
          ))}
          <path d="M35 27h24m6 0h7m6 0h12M198 27h30M37 139v-14m0 14 13-4m-13 4-7-7" />
        </g>
        <g className="drawing" transform="translate(132 89) rotate(-26) scale(18)" fill="none" strokeWidth=".065">
          {Array.from({ length: 11 }, (_, k) => (
            <path
              key={k}
              pathLength="1"
              d={knot}
              stroke={colour}
              transform={`rotate(${k * 1.8}) scale(${0.88 + k * 0.022})`}
            />
          ))}
        </g>
        <circle cx="135" cy="170" r="3" fill={ink} />
        <path d="M235 170h14" strokeWidth="1.4" />
      </g>
      {/* Succulent */}
      <path d="M87 250l50 20 84-25-51-18Z" stroke="none" fill={hatch} />
      <path d="M99 206l7 42q26 18 53 0l7-42Z" fill={colour} />
      <path d="M149 211l-5 42 15-5 7-42Z" fill={hatch} stroke="none" />
      <ellipse cx="132" cy="205" rx="34" ry="11" fill={ink} />
      <path d="M129 205Q101 172 72 170Q39 167 47 140Q78 139 101 157Q119 169 129 205Z" />
      <path d="M125 200Q116 153 86 132T79 73Q113 86 123 122Q132 146 125 200Z" fill={ink} />
      <path d="M126 206Q137 153 128 120Q119 89 165 56Q184 100 156 131T126 206Z" fill={colour} />
      <path d="M137 205Q145 163 158 143Q172 122 196 123Q191 149 168 159T137 205Z" fill={ink} />
      <path d="M139 202Q155 181 177 179T207 198Q189 210 175 196T139 202Z" fill={paper} />
      <path d="M86 90q29 39 37 88M181 136q-26 25-36 46" stroke={paper} strokeWidth="1.1" fill="none" />
      <path d="M126 203Q94 151 57 145M132 202Q140 122 159 77M145 197q22-20 51-1" fill="none" strokeWidth="1.3" />
      <path d="M105 224q25 14 57-1M107 231q22 13 54-1" strokeWidth="1.2" fill="none" />
      {/* Notebook */}
      <g transform="matrix(1 .38 -.74 .5 144 265)">
        <path d="M3 0h83v75H3Z" strokeWidth="5" fill={ink} />
        <rect width="78" height="72" fill={paper} />
        <rect y="-7" width="78" height="72" fill={colour} />
        {Array.from({ length: 7 }, (_, i) => (
          <path key={i} d={`M-4 ${i * 9}h11`} strokeWidth="3" />
        ))}
        <path d="M22 13h35M22 20h18M22 28h29" strokeWidth="1.3" />
        <path d="M69 2l4 50-2 8-3-8-4-50Z" fill={ink} />
      </g>
      {/* Keys */}
      <g transform="matrix(1 .38 -.76 .5 257 300)">
        <rect width="195" height="81" y="4" rx="6" fill={ink} />
        <rect width="195" height="81" y="-3" rx="6" fill={paper} />
        {Array.from({ length: 5 }, (_, j) =>
          Array.from({ length: 14 }, (_, i) =>
            j === 4 && i > 3 && i < 10 ? null : (
              <rect
                key={i}
                x={7 + i * 13}
                y={4 + j * 14}
                width={j === 4 && i === 3 ? 89 : 10}
                height="10"
                rx="1.5"
                strokeWidth="1.45"
                fill={j === 0 || i === 13 ? colour : paper}
              />
            ),
          ),
        )}
      </g>
      <ellipse cx="454" cy="380" rx="30" ry="14" fill={dots} stroke="none" />
      <path d="M460 353q-22 4-30 23q-1 18 23 10q25-8 24-23q0-12-17-10Z" />
      <path d="M443 362q22 0 25 14M458 367l12-13" fill="none" strokeWidth="1.5" />
      {/* Coffee */}
      <ellipse cx="536" cy="327" rx="45" ry="12" stroke="none" fill={hatch} />
      <path d="M543 286q30-11 24 13q-4 15-24 15v-7q16-1 17-11q1-9-17-2Z" />
      <path d="M493 276l3 49q23 17 47 0l3-49Z" fill={colour} />
      <ellipse cx="519.5" cy="276" rx="26.5" ry="9" />
      <ellipse cx="519" cy="277" rx="21" ry="5" fill={ink} />
      <path
        d="M505 299q8 14 23 3M506 294v-3m19 6v-3M517 254q-11-9-2-17t0-18M531 252q-10-7-1-16"
        fill="none"
        strokeWidth="1.6"
      />
    </svg>
  )
}
