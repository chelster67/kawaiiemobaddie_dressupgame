(() => {
  const STYLES = ["kawaii", "emo", "y2k"];
  const CATEGORIES = [
    { id: "hair", label: "Hair" },
    { id: "tops", label: "Tops" },
    { id: "skirts", label: "Skirts" },
    { id: "dresses", label: "Dresses" },
    { id: "shoes", label: "Shoes" },
    { id: "accessories", label: "Accessories" },
  ];

  const PAL = {
    kawaii: { a: "#ffb7d5", b: "#b8f2e6", c: "#fff3b0", d: "#ff8fab" },
    emo: { a: "#1a1a2e", b: "#4a1942", c: "#c1121f", d: "#2d2d44" },
    y2k: { a: "#ff1493", b: "#c0c0c0", c: "#00bfff", d: "#ffe066" },
  };

  const layers = {
    "hair-kawaii-twintails": `<path d="M145 95 Q200 40 255 95 Q270 130 260 170 L250 210 Q200 190 150 210 L140 170 Q130 130 145 95" fill="#ffc8dd"/><path d="M130 120 Q110 200 125 260 L145 250 Q135 200 150 140" fill="#ffb7d5"/><path d="M270 120 Q290 200 275 260 L255 250 Q265 200 250 140" fill="#ffb7d5"/><circle cx="125" cy="115" r="10" fill="#ff8fab"/><circle cx="275" cy="115" r="10" fill="#ff8fab"/>`,
    "hair-kawaii-bob": `<ellipse cx="200" cy="120" rx="78" ry="68" fill="#ffc8dd"/><path d="M125 130 Q200 200 275 130 L265 165 Q200 185 135 165 Z" fill="#ffb7d5"/>`,
    "hair-kawaii-long": `<path d="M135 90 Q200 35 265 90 Q285 150 275 240 Q200 260 125 240 Q115 150 135 90" fill="#c9b1ff"/><path d="M140 130 Q200 160 260 130" stroke="#b197fc" stroke-width="4" fill="none"/>`,
    "hair-kawaii-sidepony": `<ellipse cx="200" cy="115" rx="72" ry="62" fill="#ffd6e0"/><path d="M250 110 Q310 120 300 190 L285 185 Q295 130 245 125" fill="#ffb7d5"/><rect x="288" y="108" width="18" height="12" rx="4" fill="#ff8fab"/>`,
    "hair-emo-fringe": `<path d="M145 95 Q200 55 255 95 L260 145 Q200 125 140 145 Z" fill="#1a1a2e"/><path d="M140 120 Q200 100 260 120 L255 280 Q200 300 145 280 Z" fill="#2d2d44"/>`,
    "hair-emo-long": `<path d="M130 85 Q200 40 270 85 Q290 180 280 320 Q200 340 120 320 Q110 180 130 85" fill="#1a1a2e"/><path d="M150 130 L250 130" stroke="#4a1942" stroke-width="3"/>`,
    "hair-emo-spiky": `<path d="M160 110 L175 60 L190 105 L205 55 L220 105 L235 65 L250 110 L260 140 Q200 120 140 140 Z" fill="#1a1a2e"/>`,
    "hair-emo-halfup": `<path d="M140 95 Q200 60 260 95 Q275 160 265 250 Q200 270 135 250 Q125 160 140 95" fill="#2d2d44"/><path d="M155 95 Q200 75 245 95 Q230 130 200 135 Q170 130 155 95" fill="#1a1a2e"/><path d="M190 135 L210 135 L205 155 L195 155 Z" fill="#c1121f"/>`,
    "hair-y2k-highlights": `<ellipse cx="200" cy="118" rx="76" ry="66" fill="#3d2b1f"/><path d="M130 100 Q160 80 190 110" stroke="#ff1493" stroke-width="14" stroke-linecap="round" fill="none"/><path d="M210 105 Q240 75 270 100" stroke="#00bfff" stroke-width="12" stroke-linecap="round" fill="none"/>`,
    "hair-y2k-spacebuns": `<circle cx="155" cy="85" r="28" fill="#ff69b4"/><circle cx="245" cy="85" r="28" fill="#ff69b4"/><ellipse cx="200" cy="125" rx="55" ry="45" fill="#3d2b1f"/>`,
    "hair-y2k-clawclip": `<ellipse cx="200" cy="120" rx="70" ry="58" fill="#5c4033"/><path d="M165 75 Q200 45 235 75 L230 95 Q200 80 170 95 Z" fill="#c0c0c0"/><ellipse cx="200" cy="68" rx="22" ry="10" fill="#ff1493"/>`,
    "hair-y2k-pigtails": `<ellipse cx="200" cy="118" rx="58" ry="50" fill="#8b4513"/><path d="M145 120 Q100 160 110 230 L130 225 Q125 165 155 135" fill="#ff1493"/><path d="M255 120 Q300 160 290 230 L270 225 Q275 165 245 135" fill="#00bfff"/>`,
    "top-kawaii-hoodie": `<path d="M145 185 Q200 165 255 185 L265 290 Q200 305 135 290 Z" fill="#b8f2e6"/><circle cx="175" cy="230" r="6" fill="#ff8fab"/><circle cx="225" cy="230" r="6" fill="#ff8fab"/>`,
    "top-kawaii-blouse": `<path d="M150 185 L175 175 L200 190 L225 175 L250 185 L245 285 L155 285 Z" fill="#fff0f6"/><path d="M155 210 Q200 240 245 210" stroke="#ffb7d5" stroke-width="3" fill="none"/>`,
    "top-kawaii-crop": `<rect x="160" y="190" width="80" height="55" rx="10" fill="#ff8fab"/><path d="M175 210 L185 225 L195 205 M205 205 L215 225 L225 210" stroke="#fff" stroke-width="3" fill="none"/>`,
    "top-kawaii-sailor": `<path d="M150 185 L200 170 L250 185 L245 285 L155 285 Z" fill="#fff"/><path d="M155 210 L245 210 L200 240 Z" fill="#7eb8da"/><path d="M155 210 L245 210" stroke="#5a9fd4" stroke-width="2"/>`,
    "top-emo-bandtee": `<rect x="155" y="185" width="90" height="95" rx="6" fill="#1a1a2e"/><text x="200" y="240" text-anchor="middle" fill="#c1121f" font-size="14" font-weight="bold">ROCK</text>`,
    "top-emo-striped": `<rect x="155" y="185" width="90" height="95" rx="4" fill="#fff"/><path d="M155 200 H245 M155 215 H245 M155 230 H245 M155 245 H245 M155 260 H245" stroke="#1a1a2e" stroke-width="5"/>`,
    "top-emo-corset": `<path d="M160 185 L240 185 L235 285 L165 285 Z" fill="#2d2d44"/><path d="M170 200 H230 M170 220 H230 M170 240 H230 M170 260 H230" stroke="#c1121f" stroke-width="2"/>`,
    "top-emo-hoodie": `<path d="M140 185 Q200 165 260 185 L270 295 Q200 310 130 295 Z" fill="#1a1a2e"/><path d="M175 230 Q200 250 225 230" stroke="#4a1942" stroke-width="3" fill="none"/>`,
    "top-y2k-babytee": `<rect x="165" y="195" width="70" height="50" rx="8" fill="#ff1493"/><ellipse cx="185" cy="215" rx="8" ry="6" fill="#00bfff"/><ellipse cx="215" cy="215" rx="8" ry="6" fill="#ffe066"/>`,
    "top-y2k-velour": `<path d="M150 185 L250 185 L245 285 L155 285 Z" fill="#9b59b6"/><line x1="200" y1="185" x2="200" y2="285" stroke="#7d3c98" stroke-width="3"/>`,
    "top-y2k-tube": `<rect x="162" y="195" width="76" height="45" rx="20" fill="#ff69b4"/><circle cx="178" cy="210" r="3" fill="#fff"/><circle cx="200" cy="205" r="3" fill="#fff"/><circle cx="222" cy="210" r="3" fill="#fff"/>`,
    "top-y2k-halter": `<path d="M170 185 L200 200 L230 185 L240 280 L160 280 Z" fill="#c0c0c0"/><circle cx="185" cy="230" r="4" fill="#ff1493"/><circle cx="200" cy="245" r="4" fill="#ff1493"/><circle cx="215" cy="230" r="4" fill="#ff1493"/>`,
    "skirt-kawaii-tutu": `<path d="M155 285 Q200 275 245 285 L265 340 Q200 360 135 340 Z" fill="#ffc8dd"/><path d="M160 300 Q200 310 240 300" stroke="#ff8fab" stroke-width="2" fill="none"/>`,
    "skirt-kawaii-pleated": `<path d="M158 285 L242 285 L255 345 L145 345 Z" fill="#b8f2e6"/><path d="M170 285 L165 345 M185 285 L183 345 M200 285 L200 345 M215 285 L217 345 M230 285 L235 345" stroke="#8fdcc8" stroke-width="2"/>`,
    "skirt-kawaii-ruffle": `<path d="M152 285 H248 L260 330 Q200 355 140 330 Z" fill="#fff0f6"/><path d="M155 300 H245 L252 320 Q200 335 148 320 Z" fill="#ffb7d5"/>`,
    "skirt-kawaii-plaid": `<path d="M158 285 L242 285 L252 342 L148 342 Z" fill="#ffc8dd"/><path d="M158 285 L242 342 M242 285 L158 342" stroke="#ff8fab" stroke-width="2"/>`,
    "skirt-emo-plaid": `<path d="M158 285 L242 285 L252 345 L148 345 Z" fill="#1a1a2e"/><path d="M170 285 L165 345 M200 285 L200 345 M230 285 L235 345" stroke="#c1121f" stroke-width="3"/>`,
    "skirt-emo-tulle": `<path d="M150 285 Q200 275 250 285 L265 350 Q200 370 135 350 Z" fill="#2d2d44" opacity="0.9"/><path d="M155 300 Q200 290 245 300 L255 335 Q200 345 145 335 Z" fill="#c1121f" opacity="0.5"/>`,
    "skirt-emo-school": `<path d="M160 285 L240 285 L248 348 L152 348 Z" fill="#4a1942"/><path d="M160 285 L152 348 M200 285 L200 348 M240 285 L248 348" stroke="#1a1a2e" stroke-width="2"/>`,
    "skirt-emo-layered": `<path d="M155 285 H245 L252 320 H148 Z" fill="#1a1a2e"/><path d="M150 320 H250 L258 355 H142 Z" fill="#c1121f" opacity="0.7"/>`,
    "skirt-y2k-cargo": `<path d="M162 285 L238 285 L245 340 L155 340 Z" fill="#c4a882"/><rect x="168" y="300" width="14" height="10" fill="#8b7355"/><rect x="218" y="300" width="14" height="10" fill="#8b7355"/>`,
    "skirt-y2k-denim": `<path d="M165 285 L235 285 L242 335 L158 335 Z" fill="#4a90d9"/><path d="M200 285 L200 335" stroke="#2c5aa0" stroke-width="2"/>`,
    "skirt-y2k-metallic": `<path d="M158 285 L242 285 L255 345 L145 345 Z" fill="url(#y2kMetal)"/><path d="M170 285 L165 345 M200 285 L200 345 M230 285 L235 345" stroke="#fff" stroke-width="1" opacity="0.5"/>`,
    "skirt-y2k-mini": `<path d="M168 285 L232 285 L238 318 L162 318 Z" fill="#ff1493"/>`,
    "dress-kawaii-sundress": `<path d="M165 185 L235 185 L250 350 L150 350 Z" fill="#fff0f6"/><circle cx="185" cy="240" r="8" fill="#ff8fab"/><circle cx="215" cy="260" r="8" fill="#ffb7d5"/><circle cx="195" cy="290" r="8" fill="#b8f2e6"/>`,
    "dress-kawaii-lolita": `<path d="M155 180 L245 180 L265 360 L135 360 Z" fill="#ffc8dd"/><path d="M145 250 H255" stroke="#ff8fab" stroke-width="4"/><path d="M140 360 Q200 380 260 360 L255 375 Q200 395 145 375 Z" fill="#fff0f6"/>`,
    "dress-kawaii-strawberry": `<path d="M160 185 L240 185 L248 345 L152 345 Z" fill="#ffb7d5"/><ellipse cx="190" cy="250" rx="10" ry="12" fill="#c1121f"/><path d="M185 238 L190 228 L195 238" fill="#2d6a4f"/><ellipse cx="220" cy="280" rx="10" ry="12" fill="#c1121f"/>`,
    "dress-kawaii-jumper": `<rect x="158" y="185" width="84" height="40" rx="6" fill="#b8f2e6"/><path d="M155 225 L245 225 L252 345 L148 345 Z" fill="#ffc8dd"/>`,
    "dress-emo-slip": `<path d="M170 185 L230 185 L240 355 L160 355 Z" fill="#1a1a2e"/><path d="M175 185 Q200 210 225 185" stroke="#4a1942" stroke-width="3" fill="none"/>`,
    "dress-emo-gothic": `<path d="M150 180 L250 180 L270 365 L130 365 Z" fill="#2d2d44"/><path d="M150 220 Q200 260 250 220" stroke="#c1121f" stroke-width="2" fill="none"/>`,
    "dress-emo-pinafore": `<path d="M165 185 L235 185 L245 350 L155 350 Z" fill="#c1121f"/><rect x="165" y="185" width="70" height="50" fill="#1a1a2e"/>`,
    "dress-emo-lace": `<path d="M160 185 L240 185 L255 360 L145 360 Z" fill="#1a1a2e"/><path d="M160 220 Q200 250 240 220 Q200 280 160 220" stroke="#fff" stroke-width="1" fill="none" opacity="0.3"/>`,
    "dress-y2k-velour": `<path d="M158 185 L242 185 L255 355 L145 355 Z" fill="#9b59b6"/><line x1="200" y1="185" x2="200" y2="355" stroke="#7d3c98" stroke-width="4"/>`,
    "dress-y2k-rhinestone": `<path d="M168 185 L232 185 L242 330 L158 330 Z" fill="#ff1493"/><circle cx="185" cy="230" r="3" fill="#fff"/><circle cx="200" cy="250" r="3" fill="#fff"/><circle cx="215" cy="230" r="3" fill="#fff"/><circle cx="200" cy="210" r="3" fill="#fff"/>`,
    "dress-y2k-halter": `<path d="M175 185 L200 205 L225 185 L238 340 L162 340 Z" fill="#c0c0c0"/>`,
    "dress-y2k-tracksuit": `<path d="M155 185 L245 185 L250 350 L150 350 Z" fill="#00bfff"/><path d="M155 240 H245" stroke="#0099cc" stroke-width="3"/>`,
    "shoes-kawaii-platform": `<ellipse cx="175" cy="395" rx="22" ry="10" fill="#ffb7d5"/><rect x="158" y="375" width="34" height="18" rx="6" fill="#b8f2e6"/><ellipse cx="225" cy="395" rx="22" ry="10" fill="#ffb7d5"/><rect x="208" y="375" width="34" height="18" rx="6" fill="#b8f2e6"/>`,
    "shoes-kawaii-maryjane": `<ellipse cx="175" cy="392" rx="18" ry="8" fill="#ff8fab"/><path d="M160 375 H190 Q175 365 160 375" fill="#ffc8dd"/><ellipse cx="225" cy="392" rx="18" ry="8" fill="#ff8fab"/><path d="M210 375 H240 Q225 365 210 375" fill="#ffc8dd"/>`,
    "shoes-kawaii-fluffy": `<ellipse cx="175" cy="393" rx="24" ry="12" fill="#fff0f6"/><ellipse cx="225" cy="393" rx="24" ry="12" fill="#fff0f6"/><rect x="158" y="378" width="34" height="12" rx="6" fill="#ffb7d5"/><rect x="208" y="378" width="34" height="12" rx="6" fill="#ffb7d5"/>`,
    "shoes-kawaii-pastel": `<ellipse cx="175" cy="390" rx="20" ry="9" fill="#b8f2e6"/><ellipse cx="225" cy="390" rx="20" ry="9" fill="#ffc8dd"/>`,
    "shoes-emo-combat": `<path d="M155 372 L195 372 L200 400 L150 400 Z" fill="#1a1a2e"/><path d="M205 372 L245 372 L250 400 L200 400 Z" fill="#1a1a2e"/><circle cx="170" cy="382" r="3" fill="#c1121f"/><circle cx="220" cy="382" r="3" fill="#c1121f"/>`,
    "shoes-emo-maryjane": `<ellipse cx="175" cy="392" rx="18" ry="8" fill="#1a1a2e"/><ellipse cx="225" cy="392" rx="18" ry="8" fill="#1a1a2e"/><rect x="172" y="378" width="6" height="8" fill="#c1121f"/><rect x="222" y="378" width="6" height="8" fill="#c1121f"/>`,
    "shoes-emo-studded": `<ellipse cx="175" cy="390" rx="20" ry="9" fill="#2d2d44"/><ellipse cx="225" cy="390" rx="20" ry="9" fill="#2d2d44"/><circle cx="168" cy="385" r="2" fill="#c0c0c0"/><circle cx="232" cy="385" r="2" fill="#c0c0c0"/>`,
    "shoes-emo-platform": `<rect x="152" y="375" width="40" height="22" rx="4" fill="#1a1a2e"/><rect x="208" y="375" width="40" height="22" rx="4" fill="#1a1a2e"/><rect x="148" y="395" width="48" height="8" rx="2" fill="#4a1942"/><rect x="204" y="395" width="48" height="8" rx="2" fill="#4a1942"/>`,
    "shoes-y2k-sandals": `<path d="M160 385 H190 M210 385 H240" stroke="#ff1493" stroke-width="4"/><ellipse cx="175" cy="392" rx="18" ry="7" fill="#c0c0c0"/><ellipse cx="225" cy="392" rx="18" ry="7" fill="#c0c0c0"/>`,
    "shoes-y2k-sneakers": `<ellipse cx="175" cy="390" rx="22" ry="10" fill="#fff"/><ellipse cx="225" cy="390" rx="22" ry="10" fill="#fff"/><path d="M158 385 H192 M208 385 H242" stroke="#ff1493" stroke-width="3"/>`,
    "shoes-y2k-jelly": `<ellipse cx="175" cy="390" rx="20" ry="10" fill="#ff69b4" opacity="0.6"/><ellipse cx="225" cy="390" rx="20" ry="10" fill="#00bfff" opacity="0.6"/>`,
    "shoes-y2k-heels": `<ellipse cx="175" cy="392" rx="16" ry="7" fill="#ff1493"/><path d="M175 385 L175 405" stroke="#ff1493" stroke-width="3"/><ellipse cx="225" cy="392" rx="16" ry="7" fill="#ff1493"/><path d="M225 385 L225 405" stroke="#ff1493" stroke-width="3"/>`,
    "acc-kawaii-bow": `<path d="M185 88 L200 98 L215 88 L215 105 L185 105 Z" fill="#ff8fab"/><circle cx="200" cy="96" r="5" fill="#ffb7d5"/>`,
    "acc-kawaii-stars": `<polygon points="130,100 133,108 142,108 135,113 138,122 130,117 122,122 125,113 118,108 127,108" fill="#fff3b0"/><polygon points="270,105 272,110 278,110 273,113 275,119 270,116 265,119 267,113 262,110 268,110" fill="#b8f2e6"/>`,
    "acc-kawaii-backpack": `<rect x="115" y="220" width="35" height="40" rx="8" fill="#ffb7d5"/><circle cx="132" cy="240" r="8" fill="#fff0f6"/>`,
    "acc-kawaii-pearl": `<circle cx="200" cy="175" r="6" fill="#fff"/><circle cx="188" cy="178" r="4" fill="#fff0f6"/><circle cx="212" cy="178" r="4" fill="#fff0f6"/>`,
    "acc-kawaii-socks": `<rect x="163" y="348" width="24" height="28" rx="4" fill="#ffc8dd"/><rect x="213" y="348" width="24" height="28" rx="4" fill="#b8f2e6"/>`,
    "acc-emo-choker": `<rect x="182" y="168" width="36" height="8" rx="4" fill="#1a1a2e"/><polygon points="198,168 200,158 202,168" fill="#c1121f"/>`,
    "acc-emo-belt": `<rect x="158" y="278" width="84" height="8" fill="#1a1a2e"/><rect x="170" y="276" width="6" height="12" fill="#c0c0c0"/><rect x="190" y="276" width="6" height="12" fill="#c0c0c0"/><rect x="210" y="276" width="6" height="12" fill="#c0c0c0"/>`,
    "acc-emo-gloves": `<rect x="118" y="240" width="22" height="35" rx="4" fill="#2d2d44"/><rect x="260" y="240" width="22" height="35" rx="4" fill="#2d2d44"/>`,
    "acc-emo-cross": `<rect x="197" y="172" width="6" height="18" fill="#c0c0c0"/><rect x="191" y="178" width="18" height="6" fill="#c0c0c0"/>`,
    "acc-emo-chain": `<rect x="250" y="265" width="30" height="12" rx="3" fill="#1a1a2e"/><circle cx="265" cy="285" r="8" fill="#4a1942"/>`,
    "acc-y2k-shades": `<rect x="172" y="138" width="56" height="18" rx="8" fill="#ff1493" opacity="0.85"/><rect x="175" y="142" width="22" height="10" rx="4" fill="#1a1a2e" opacity="0.6"/><rect x="203" y="142" width="22" height="10" rx="4" fill="#1a1a2e" opacity="0.6"/>`,
    "acc-y2k-butterfly": `<ellipse cx="130" cy="95" rx="10" ry="8" fill="#ff1493"/><ellipse cx="145" cy="95" rx="10" ry="8" fill="#00bfff"/><ellipse cx="255" cy="100" rx="10" ry="8" fill="#ffe066"/><ellipse cx="270" cy="100" rx="10" ry="8" fill="#ff1493"/>`,
    "acc-y2k-chain": `<path d="M200 285 Q210 300 200 315 Q190 300 200 285" stroke="#c0c0c0" stroke-width="3" fill="none"/><circle cx="200" cy="318" r="4" fill="#ff1493"/>`,
    "acc-y2k-bag": `<rect x="255" y="250" width="28" height="22" rx="4" fill="#c0c0c0"/><path d="M262 250 Q269 235 276 250" stroke="#ff1493" stroke-width="2" fill="none"/>`,
    "acc-y2k-hoops": `<circle cx="148" cy="155" r="10" stroke="#c0c0c0" stroke-width="3" fill="none"/><circle cx="252" cy="155" r="10" stroke="#c0c0c0" stroke-width="3" fill="none"/>`,
  };

  const catalog = [];
  const itemMeta = {
    hair: [
      ["kawaii", "twintails", "Twin Tails"], ["kawaii", "bob", "Fluffy Bob"], ["kawaii", "long", "Pastel Long"], ["kawaii", "sidepony", "Side Pony"],
      ["emo", "fringe", "Side Fringe"], ["emo", "long", "Black Long"], ["emo", "spiky", "Spiky Cut"], ["emo", "halfup", "Half-Up"],
      ["y2k", "highlights", "Highlights"], ["y2k", "spacebuns", "Space Buns"], ["y2k", "clawclip", "Claw Clip"], ["y2k", "pigtails", "Crimped Tails"],
    ],
    tops: [
      ["kawaii", "hoodie", "Pastel Hoodie"], ["kawaii", "blouse", "Frilly Blouse"], ["kawaii", "crop", "Heart Crop"], ["kawaii", "sailor", "Sailor Top"],
      ["emo", "bandtee", "Band Tee"], ["emo", "striped", "Striped LS"], ["emo", "corset", "Corset Top"], ["emo", "hoodie", "Black Hoodie"],
      ["y2k", "babytee", "Baby Tee"], ["y2k", "velour", "Velour Zip"], ["y2k", "tube", "Tube Top"], ["y2k", "halter", "Rhinestone Halter"],
    ],
    skirts: [
      ["kawaii", "tutu", "Tutu"], ["kawaii", "pleated", "Pleated Mini"], ["kawaii", "ruffle", "Ruffle Skirt"], ["kawaii", "plaid", "Pastel Plaid"],
      ["emo", "plaid", "Plaid Mini"], ["emo", "tulle", "Layered Tulle"], ["emo", "school", "Dark Pleated"], ["emo", "layered", "Red Layer"],
      ["y2k", "cargo", "Cargo Mini"], ["y2k", "denim", "Denim Micro"], ["y2k", "metallic", "Metallic"], ["y2k", "mini", "Hot Mini"],
    ],
    dresses: [
      ["kawaii", "sundress", "Sundress"], ["kawaii", "lolita", "Lolita"], ["kawaii", "strawberry", "Strawberry"], ["kawaii", "jumper", "Jumper Dress"],
      ["emo", "slip", "Slip Dress"], ["emo", "gothic", "Gothic Lace"], ["emo", "pinafore", "Red Pinafore"], ["emo", "lace", "Black Lace"],
      ["y2k", "velour", "Velour Dress"], ["y2k", "rhinestone", "Rhinestone Mini"], ["y2k", "halter", "Halter Dress"], ["y2k", "tracksuit", "Track Dress"],
    ],
    shoes: [
      ["kawaii", "platform", "Platform"], ["kawaii", "maryjane", "Mary Janes"], ["kawaii", "fluffy", "Fluffy Boots"], ["kawaii", "pastel", "Pastel Sneaks"],
      ["emo", "combat", "Combat Boots"], ["emo", "maryjane", "Dark Mary Janes"], ["emo", "studded", "Studded Flats"], ["emo", "platform", "Platform Boots"],
      ["y2k", "sandals", "Platform Sandals"], ["y2k", "sneakers", "Chunky Sneaks"], ["y2k", "jelly", "Jelly Heels"], ["y2k", "heels", "Clear Heels"],
    ],
    accessories: [
      ["kawaii", "bow", "Big Bow"], ["kawaii", "stars", "Star Clips"], ["kawaii", "backpack", "Plush Bag"], ["kawaii", "pearl", "Pearls"], ["kawaii", "socks", "Knee Socks"],
      ["emo", "choker", "Spiked Choker"], ["emo", "belt", "Studded Belt"], ["emo", "gloves", "Fingerless"], ["emo", "cross", "Cross Necklace"], ["emo", "chain", "Chain Wallet"],
      ["y2k", "shades", "Tiny Shades"], ["y2k", "butterfly", "Butterfly Clips"], ["y2k", "chain", "Belly Chain"], ["y2k", "bag", "Mini Bag"], ["y2k", "hoops", "Hoops"],
    ],
  };

  const prefix = { hair: "hair", tops: "top", skirts: "skirt", dresses: "dress", shoes: "shoes", accessories: "acc" };
  for (const [cat, items] of Object.entries(itemMeta)) {
    for (const [style, slug, label] of items) {
      const id = `${prefix[cat]}-${style}-${slug}`;
      catalog.push({ id, category: cat, style, label, svg: layers[id] || "" });
    }
  }

  const ui = { activeStyle: "kawaii", activeCategory: "hair", randomWithinStyle: false };
  const defaultOutfit = {
    hair: "hair-kawaii-twintails",
    top: null,
    skirt: "skirt-kawaii-tutu",
    dress: null,
    shoes: "shoes-kawaii-platform",
    accessories: ["acc-kawaii-bow"],
  };
  let outfit = structuredClone(defaultOutfit);

  const styleTabsEl = document.getElementById("style-tabs");
  const categoryTabsEl = document.getElementById("category-tabs");
  const itemGridEl = document.getElementById("item-grid");
  const summaryEl = document.getElementById("outfit-summary");
  const characterEl = document.getElementById("character");
  const layersRoot = document.getElementById("outfit-layers");

  function thumbSvg(item) {
    const p = PAL[item.style];
    return `<svg viewBox="0 0 60 60" aria-hidden="true"><rect width="60" height="60" rx="10" fill="${p.a}" opacity="0.35"/><circle cx="48" cy="12" r="5" fill="${p.c}"/></svg>`;
  }

  function injectLayers() {
    catalog.forEach((item) => {
      if (!item.svg) return;
      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.setAttribute("id", item.id);
      g.setAttribute("class", "outfit-layer");
      g.innerHTML = item.svg;
      layersRoot.appendChild(g);
    });
  }

  function getFilteredItems() {
    return catalog.filter((item) => item.category === ui.activeCategory && item.style === ui.activeStyle);
  }

  const OUTFIT_KEYS = { hair: "hair", tops: "top", skirts: "skirt", dresses: "dress", shoes: "shoes" };

  function isSelected(item) {
    if (item.category === "accessories") return outfit.accessories.includes(item.id);
    return outfit[OUTFIT_KEYS[item.category]] === item.id;
  }

  function selectItem(item) {
    if (item.category === "accessories") {
      const idx = outfit.accessories.indexOf(item.id);
      if (idx >= 0) outfit.accessories.splice(idx, 1);
      else outfit.accessories.push(item.id);
    } else if (item.category === "dresses") {
      outfit.dress = outfit.dress === item.id ? null : item.id;
      if (outfit.dress) { outfit.top = null; outfit.skirt = null; }
    } else if (item.category === "tops") {
      outfit.top = outfit.top === item.id ? null : item.id;
      if (outfit.top) outfit.dress = null;
    } else if (item.category === "skirts") {
      outfit.skirt = outfit.skirt === item.id ? null : item.id;
      if (outfit.skirt) outfit.dress = null;
    } else if (item.category === "hair") {
      outfit.hair = outfit.hair === item.id ? null : item.id;
    } else if (item.category === "shoes") {
      outfit.shoes = outfit.shoes === item.id ? null : item.id;
    }
    applyOutfit();
    renderGrid();
    renderSummary();
  }

  function clearCategory(cat) {
    if (cat === "accessories") outfit.accessories = [];
    else if (cat === "tops") outfit.top = null;
    else if (cat === "skirts") outfit.skirt = null;
    else if (cat === "dresses") outfit.dress = null;
    else if (cat === "hair") outfit.hair = null;
    else if (cat === "shoes") outfit.shoes = null;
    applyOutfit();
    renderGrid();
    renderSummary();
  }

  function applyOutfit() {
    document.querySelectorAll(".outfit-layer").forEach((el) => el.classList.remove("visible"));
    const show = new Set(outfit.accessories);
    if (outfit.hair) show.add(outfit.hair);
    if (outfit.shoes) show.add(outfit.shoes);
    if (outfit.dress) show.add(outfit.dress);
    else {
      if (outfit.top) show.add(outfit.top);
      if (outfit.skirt) show.add(outfit.skirt);
    }
    show.forEach((id) => document.getElementById(id)?.classList.add("visible"));
  }

  function labelFor(id) {
    return catalog.find((c) => c.id === id)?.label || id;
  }

  function renderSummary() {
    const parts = [];
    if (outfit.hair) parts.push(labelFor(outfit.hair));
    if (outfit.dress) parts.push(labelFor(outfit.dress));
    else {
      if (outfit.top) parts.push(labelFor(outfit.top));
      if (outfit.skirt) parts.push(labelFor(outfit.skirt));
    }
    if (outfit.shoes) parts.push(labelFor(outfit.shoes));
    outfit.accessories.forEach((a) => parts.push(labelFor(a)));
    summaryEl.innerHTML = `<strong>Current look</strong>${parts.length ? parts.join(" · ") : "Nothing yet — pick something cute!"}`
  }

  function renderStyleTabs() {
    styleTabsEl.innerHTML = STYLES.map((s) =>
      `<button type="button" class="tab-btn${ui.activeStyle === s ? " active" : ""}" data-style="${s}">${{ kawaii: "Kawaii", emo: "Emo", y2k: "Y2K" }[s]}</button>`
    ).join("");
  }

  function renderCategoryTabs() {
    categoryTabsEl.innerHTML = CATEGORIES.map((c) =>
      `<button type="button" class="tab-btn${ui.activeCategory === c.id ? " active" : ""}" data-category="${c.id}">${c.label}</button>`
    ).join("");
  }

  function renderGrid() {
    const items = getFilteredItems();
    const noneSelected = ui.activeCategory === "accessories"
      ? outfit.accessories.length === 0
      : !outfit[{ tops: "top", skirts: "skirt", dresses: "dress", shoes: "shoes", hair: "hair" }[ui.activeCategory]];

    itemGridEl.innerHTML = `
      <button type="button" class="item-btn${noneSelected ? " selected" : ""}" data-none="1">
        <span class="item-label">None</span>
      </button>
      ${items.map((item) => `
        <button type="button" class="item-btn${isSelected(item) ? " selected" : ""}" data-id="${item.id}">
          ${thumbSvg(item)}
          <span class="style-dot ${item.style}"></span>
          <span class="item-label">${item.label}</span>
        </button>`).join("")}
    `;
  }

  function randomize() {
    const pool = ui.randomWithinStyle
      ? catalog.filter((i) => i.style === ui.activeStyle)
      : catalog;

    const byCat = {};
    pool.forEach((i) => {
      (byCat[i.category] ||= []).push(i);
    });

    const pick = (cat) => {
      const list = byCat[cat];
      if (!list?.length) return null;
      return list[Math.floor(Math.random() * list.length)].id;
    };

    outfit.hair = pick("hair");
    outfit.shoes = pick("shoes");
    outfit.accessories = [];
    const accList = byCat.accessories || [];
    const accCount = Math.floor(Math.random() * 3);
    for (let n = 0; n < accCount && accList.length; n++) {
      const id = accList[Math.floor(Math.random() * accList.length)].id;
      if (!outfit.accessories.includes(id)) outfit.accessories.push(id);
    }

    if (Math.random() > 0.45) {
      outfit.dress = pick("dresses");
      outfit.top = null;
      outfit.skirt = null;
    } else {
      outfit.dress = null;
      outfit.top = pick("tops");
      outfit.skirt = pick("skirts");
    }

    applyOutfit();
    renderGrid();
    renderSummary();
  }

  function resetOutfit() {
    outfit = structuredClone(defaultOutfit);
    applyOutfit();
    renderGrid();
    renderSummary();
  }

  styleTabsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-style]");
    if (!btn) return;
    ui.activeStyle = btn.dataset.style;
    renderStyleTabs();
    renderGrid();
  });

  categoryTabsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (!btn) return;
    ui.activeCategory = btn.dataset.category;
    renderCategoryTabs();
    renderGrid();
  });

  itemGridEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".item-btn");
    if (!btn) return;
    if (btn.dataset.none) return clearCategory(ui.activeCategory);
    const item = catalog.find((c) => c.id === btn.dataset.id);
    if (item) selectItem(item);
  });

  document.getElementById("btn-random").addEventListener("click", randomize);
  document.getElementById("btn-reset").addEventListener("click", resetOutfit);

  // --- STORY MODE LOGIC ---
  
  const storyScreen = document.getElementById("story-screen");
  const dressupScreen = document.getElementById("dressup-screen");
  const sceneBg = document.getElementById("scene-bg");
  const speakerName = document.getElementById("speaker-name");
  const dialogueText = document.getElementById("dialogue-text");
  const storyChoices = document.getElementById("story-choices");
  const boyAvatar = document.getElementById("boy-avatar");
  
  let chosenFood = { label: "", clean: "" };

  function startAct(actNumber) {
    // Clear the board
    sceneBg.className = "scene-background";
    storyChoices.innerHTML = "";
    
    // Act 1: The Invitation at School
    if (actNumber === 1) {
      storyScreen.classList.remove("hidden");
      dressupScreen.classList.add("hidden");
      boyAvatar.classList.remove("hidden");
      sceneBg.classList.add("scene-bg-school");
      
      speakerName.textContent = "Cute Guy";
      dialogueText.textContent = "Hey! I was wondering... would you want to go grab dinner with me tonight?";
      
      const btn = document.createElement("button");
      btn.className = "choice-btn";
      btn.textContent = "I'd love to! Let me go get ready. 💕";
      btn.onclick = () => startAct(2);
      storyChoices.appendChild(btn);
    }
    
    // Act 2: The Dress-Up Room
    else if (actNumber === 2) {
      storyScreen.classList.add("hidden");
      dressupScreen.classList.remove("hidden");
      // The player now uses your awesome dress-up UI!
    }
    
    // Act 3: The Dinner Date
    else if (actNumber === 3) {
      storyScreen.classList.remove("hidden");
      dressupScreen.classList.add("hidden");
      sceneBg.classList.add("scene-bg-restaurant");
      
      speakerName.textContent = "Cute Guy";
      dialogueText.textContent = "Wow, you look amazing! This place is great. What are you thinking of ordering?";
      
      const foods = [
        { label: "Roasted Turkey 🦃", clean: "roasted turkey" },
        { label: "Spicy Pasta 🍝", clean: "spicy pasta" },
        { label: "A Big Steak 🥩", clean: "steak" },
        { label: "Just a Salad 🥗", clean: "salad" }
      ];
      
      foods.forEach(food => {
          const btn = document.createElement("button");
          btn.className = "choice-btn";
          btn.textContent = `I'll have the ${food.label}`;
          btn.onclick = () => {
              chosenFood = food;
              startAct(4);
          };
          storyChoices.appendChild(btn);
      });
    }
    
    // Act 4: The Goodbye
    else if (actNumber === 4) {
      sceneBg.classList.add("scene-bg-porch");
      speakerName.textContent = "Cute Guy";
      dialogueText.textContent = `That ${chosenFood.clean} was delicious. I had a really great time tonight.`;
      
      const endings = [
          { text: "Shake his hand 🤝", reply: "Oh, very formal! Haha. Have a good night!" },
          { text: "Give him a hug 🤗", reply: "Aww, this was nice. See you at school!" },
          { text: "Kiss him on the cheek 💋", reply: "Woah... I can't wait for our next date! Goodnight!" },
          { text: "Ignore him and walk inside 🚪", reply: "...Ouch. Okay then. Bye." }
      ];
      
      endings.forEach(ending => {
          const btn = document.createElement("button");
          btn.className = "choice-btn";
          btn.textContent = ending.text;
          btn.onclick = () => {
              storyChoices.innerHTML = ""; // Clear options
              dialogueText.textContent = ending.reply;
              
              // Add a Play Again button
              const replayBtn = document.createElement("button");
              replayBtn.className = "choice-btn";
              replayBtn.textContent = "Play Again 🔄";
              replayBtn.onclick = () => {
                  resetOutfit();
                  startAct(1); // Restart!
              };
              storyChoices.appendChild(replayBtn);
          };
          storyChoices.appendChild(btn);
      });
    }
  }

  // Hook up the new button to transition from Act 2 -> Act 3
  document.getElementById("btn-finish-outfit").addEventListener("click", () => {
      startAct(3);
  });

  // INITIALIZE DRESS UP SYSTEM
  injectLayers();
  renderStyleTabs();
  renderCategoryTabs();
  renderGrid();
  applyOutfit();
  renderSummary();
  
  // START THE STORY
  startAct(1);

})();