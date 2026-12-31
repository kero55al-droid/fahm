'use strict';
/* Visual library: schematic maps, object drawings, diagrams, timelines.
   Every function returns an SVG string. hl = list of ids to highlight. */
const INK='#26443b', GOLD='#a97a2f', SEA='#dbe8ea', LAND='#f4ecd8', LINE='#cdbd9a', RED='#8f3f33';
const svg=(vb,inner)=>`<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img">${inner}</svg>`;
const T=(x,y,txt,size,fill,anchor,weight)=>`<text x="${x}" y="${y}" font-size="${size||11}" fill="${fill||INK}" text-anchor="${anchor||'middle'}" font-family="'SF Arabic','Segoe UI',Tahoma,sans-serif" font-weight="${weight||600}">${txt}</text>`;
const dot=(x,y,on)=>`<circle cx="${x}" cy="${y}" r="${on?5:3.6}" fill="${on?RED:'#8fa39a'}" stroke="#fffdf8" stroke-width="1.6"/>`;
const city=(x,y,id,label,hl,dx,dy)=>{
  const on=!hl||!hl.length||hl.includes(id);
  return `<g opacity="${on?1:.85}">${dot(x,y,on&&hl&&hl.length)}${T(x+(dx||0),y+(dy||-10),label,on?11.5:11,on?INK:'#3d5049','middle',on?600:700)}</g>`;
};
const VIS={};

/* ================= MAPS ================= */
VIS['galilee-judea']=hl=>svg('0 0 360 470',`
 <rect width="360" height="470" fill="${LAND}"/>
 <rect x="0" y="0" width="42" height="470" fill="${SEA}"/>
 ${T(21,240,'البحر المتوسط',8.5,'#7d9aa0')}
 <path d="M252 60 C242 120 264 150 252 200 C240 250 270 300 258 360 C248 410 264 440 260 462" fill="none" stroke="#a8c6cc" stroke-width="7" opacity=".85"/>
 <ellipse cx="252" cy="148" rx="30" ry="17" fill="#cfe4e8" stroke="#a8c6cc" stroke-width="1.5"/>
 <ellipse cx="260" cy="424" rx="21" ry="33" fill="#cfe4e8" stroke="#a8c6cc" stroke-width="1.5"/>
 ${T(310,148,'بحر الجليل',8.5,'#7d9aa0')}
 ${T(300,424,'البحر الميت',8.5,'#7d9aa0')}
 ${T(120,108,'الجليل',12,'#c3b190')}
 ${T(120,246,'السامرة',12,'#c3b190')}
 ${T(120,392,'اليهودية',12,'#c3b190')}
 ${T(300,214,'عبر الأردن',8.5,'#c3b190')}
 <path d="M0 205 L360 205" stroke="${LINE}" stroke-width="1" stroke-dasharray="4 6"/>
 <path d="M0 330 L360 330" stroke="${LINE}" stroke-width="1" stroke-dasharray="4 6"/>
 ${city(214,130,'capernaum','كفرناحوم',hl,0,-10)}
 ${city(168,166,'cana','قانا',hl,-6,-10)}
 ${city(160,196,'nazareth','الناصرة',hl,-4,16)}
 ${city(252,148,'sea-galilee','',hl,0,0)}
 ${city(272,220,'bethany-jordan','بيت عبرة',hl,4,20)}
 ${city(186,262,'sychar','سوخار',hl,0,-10)}
 ${city(150,288,'samaria','السامرة',hl,0,16)}
 ${city(168,362,'jerusalem','أورشليم',hl,0,-10)}
 ${city(150,388,'bethlehem','بيت لحم',hl,-6,18)}
 ${city(196,352,'bethany','بيت عنيا',hl,4,16)}
 ${city(212,330,'ephraim','أفرايم',hl,26,-4)}
 <rect x="6" y="442" width="348" height="22" fill="#fffdf8" opacity=".75"/>
 ${T(180,457,'خريطة توضيحية لأماكن خدمة يسوع',8.5,'#8b7a58')}
`);
VIS['egypt-route']=hl=>svg('0 0 360 520',`
 <rect width="360" height="520" fill="${LAND}"/>
 <path d="M0 0 L214 0 L152 72 L96 134 L40 172 L0 190 Z" fill="${SEA}"/>
 <path d="M214 0 L152 72 L96 134 L40 172 L0 190" fill="none" stroke="#a8c6cc" stroke-width="2"/>
 ${T(88,92,'البحر المتوسط',9,'#7d9aa0')}
 <path d="M124 520 C116 430 104 330 100 236" fill="none" stroke="#a8c6cc" stroke-width="6" opacity=".9"/>
 <path d="M100 236 L62 176" fill="none" stroke="#a8c6cc" stroke-width="4" opacity=".9"/>
 <path d="M100 236 L124 176" fill="none" stroke="#a8c6cc" stroke-width="4" opacity=".9"/>
 ${T(206,352,'نهر النيل',9,'#7d9aa0')}
 <path d="M168 172 C162 250 156 360 150 520" fill="none" stroke="${LINE}" stroke-width="1.6" stroke-dasharray="5 7"/>
 ${T(178,300,'حد مصر',8.5,'#8b7a58')}
 ${T(300,58,'اليهودية',12,'#c3b190')}
 ${T(196,430,'مصر',13,'#c3b190')}
 ${T(244,262,'سينا',10,'#c3b190')}
 <path d="M296 122 C288 140 250 148 210 152 C192 158 178 178 150 214 C130 250 112 292 104 330" fill="none" stroke="${RED}" stroke-width="2.4" stroke-dasharray="7 5" opacity=".85"/>
 ${city(300,96,'jerusalem','أورشليم',hl,0,-10)}
 ${city(296,122,'bethlehem','بيت لحم',hl,0,17)}
 ${city(282,154,'hebron','حبرون',hl,0,17)}
 ${city(208,150,'gaza','غزة',hl,0,18)}
 ${city(172,170,'raphia','رفيح',hl,-2,18)}
 ${city(58,180,'alexandria','الإسكندرية',hl,26,20)}
 ${city(104,330,'egypt','',hl,0,0)}
 <rect x="6" y="490" width="348" height="24" fill="#fffdf8" opacity=".85"/>
 ${T(180,506,'رحلة الهروب إلى مصر والرجوع منها',8.5,'#8b7a58')}
`);
VIS['jerusalem']=hl=>svg('0 0 360 320',`
 <rect width="360" height="320" fill="${LAND}"/>
 <path d="M36 44 L246 44 L296 96 L296 250 L36 250 Z" fill="#f9f2e0" stroke="${LINE}" stroke-width="3"/>
 <rect x="196" y="56" width="88" height="60" fill="#efe3c6" stroke="${LINE}" stroke-width="1.5"/>
 ${T(240,88,'الهيكل',10.5,INK)}
 <rect x="176" y="30" width="34" height="14" rx="3" fill="#cfe4e8" stroke="#a8c6cc"/>
 ${T(193,22,'بيت حسدا',9,RED)}
 <rect x="146" y="196" width="32" height="18" rx="3" fill="#cfe4e8" stroke="#a8c6cc"/>
 ${T(162,232,'بركة سلوام',9,RED)}
 <path d="M306 26 C296 120 316 200 302 306" fill="none" stroke="#a8c6cc" stroke-width="6" opacity=".8"/>
 ${T(330,170,'وادي قدرون',8.5,'#7d9aa0')}
 ${city(66,92,'golgotha','الجلجثة',hl,0,-10)}
 ${city(54,196,'tomb','القبر',hl,0,20)}
 ${city(104,232,'upper','العلّية',hl,0,20)}
 ${city(140,148,'praetorium','دار الولاية',hl,-4,20)}
 ${city(214,140,'temple','',hl,0,0)}
 <rect x="6" y="286" width="348" height="22" fill="#fffdf8" opacity=".8"/>
 ${T(180,301,'أورشليم في زمن يسوع — رسم تخطيطي',8.5,'#8b7a58')}
`);
VIS['paul-world']=hl=>svg('0 0 400 300',`
 <rect width="400" height="300" fill="#cfe0e4"/>
 <path d="M34 0 L96 0 C108 34 92 62 84 88 L116 116 L106 130 L64 104 L40 128 L24 84 Z" fill="${LAND}" stroke="#b9a883" stroke-width="1.5"/>
 <path d="M148 0 L226 0 L222 56 L206 96 L186 84 L166 50 Z" fill="${LAND}" stroke="#b9a883" stroke-width="1.5"/>
 <path d="M236 40 L400 30 L400 156 L302 168 L248 140 L232 92 Z" fill="${LAND}" stroke="#b9a883" stroke-width="1.5"/>
 <path d="M330 168 L400 156 L400 300 L326 300 L318 220 Z" fill="${LAND}" stroke="#b9a883" stroke-width="1.5"/>
 <ellipse cx="296" cy="182" rx="14" ry="8" fill="${LAND}" stroke="#b9a883" stroke-width="1.2"/>
 <ellipse cx="196" cy="196" rx="18" ry="7" fill="${LAND}" stroke="#b9a883" stroke-width="1.2"/>
 ${T(128,240,'البحر المتوسط',10.5,'#5f8289')}
 ${T(330,78,'آسيا الصغرى',9.5,'#a08d67')}
 ${T(360,210,'اليهودية',9.5,'#a08d67')}
 ${T(58,60,'إيطاليا',9.5,'#a08d67')}
 <path d="M330 148 Q205 196 92 84" fill="none" stroke="${RED}" stroke-width="2" stroke-dasharray="6 5"/>
 <path d="M98 92 Q212 124 322 154" fill="none" stroke="#7d5418" stroke-width="2.2"/>
 <text x="166" y="200" font-size="10.5" fill="${RED}" text-anchor="middle" font-family="'SF Arabic','Segoe UI',Tahoma,sans-serif" font-weight="700" paint-order="stroke" stroke="#eef4f5" stroke-width="5">أنسيمس هرب إلى روما</text>
 <text x="206" y="108" font-size="10.5" fill="#7d5418" text-anchor="middle" font-family="'SF Arabic','Segoe UI',Tahoma,sans-serif" font-weight="700" paint-order="stroke" stroke="#f4ecd8" stroke-width="5">رجع معه بولس بالخطاب</text>
 ${city(86,74,'rome','روما',hl,0,-12)}
 ${city(200,60,'thessalonica','تسالونيكي',hl,0,-12)}
 ${city(272,104,'ephesus','أفسس',hl,0,-12)}
 ${city(330,140,'colossae','كولوسي',hl,14,-8)}
 ${city(340,160,'laodicea','لاودكية',hl,18,16)}
 ${city(150,150,'corinth','كورنثوس',hl,-26,16)}
 ${city(352,240,'jerusalem','أورشليم',hl,-8,18)}
 <rect x="6" y="274" width="388" height="20" fill="#fffdf8" opacity=".92"/>
 ${T(200,288,'كولوسي في وادي ليكس — روما عاصمة الإمبراطورية',9,'#8b7a58')}
`);

/* ================= OBJECTS ================= */
const frame=(inner)=>svg('0 0 300 190',`<rect width="300" height="190" fill="#fbf7ec"/>${inner}`);
VIS['lamb']=()=>frame(`
 <g>
  <ellipse cx="146" cy="100" rx="48" ry="30" fill="#fdfbf3" stroke="${INK}" stroke-width="2.2"/>
  <circle cx="112" cy="86" r="15" fill="#fdfbf3" stroke="${INK}" stroke-width="2"/>
  <circle cx="132" cy="74" r="15" fill="#fdfbf3" stroke="${INK}" stroke-width="2"/>
  <circle cx="156" cy="72" r="15" fill="#fdfbf3" stroke="${INK}" stroke-width="2"/>
  <circle cx="178" cy="82" r="14" fill="#fdfbf3" stroke="${INK}" stroke-width="2"/>
  <circle cx="190" cy="100" r="14" fill="#fdfbf3" stroke="${INK}" stroke-width="2"/>
  <path d="M196 106 c12 -2 20 6 18 14 -2 8 -12 10 -20 6" fill="#fdfbf3" stroke="${INK}" stroke-width="2"/>
  <ellipse cx="205" cy="96" rx="13" ry="10" fill="#efe3c6" stroke="${INK}" stroke-width="2"/>
  <path d="M205 88 c-4 -6 2 -10 6 -6" fill="none" stroke="${INK}" stroke-width="2"/>
  <circle cx="210" cy="96" r="1.8" fill="${INK}"/>
  <path d="M196 100 l-8 -4 M196 104 l-9 2" stroke="${INK}" stroke-width="1.6"/>
  <path d="M120 128 v22 M140 130 v20 M164 130 v20 M184 128 v22" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
  <path d="M100 104 c-10 4 -12 14 -4 20" fill="none" stroke="${INK}" stroke-width="2"/>
 </g>
 ${T(150,178,'حمل الله الذي يرفع خطية العالم',10,'#8b7a58')}
`);
VIS['dove']=()=>frame(`
 <path d="M112 44 v26" stroke="${GOLD}" stroke-width="2" stroke-dasharray="3 4"/>
 <path d="M112 70 l-5 8 9 4 4 -9 z" fill="${GOLD}"/>
 <!-- body -->
 <path d="M118 92 C136 84 168 84 190 96 C206 105 214 112 222 118 C206 116 190 118 176 122 C154 128 132 122 120 112 Z" fill="#fbf6e8" stroke="${INK}" stroke-width="2.2"/>
 <!-- far wing -->
 <path d="M150 92 C160 70 178 60 198 60 C186 70 178 82 174 94 Z" fill="#efe6cf" stroke="${INK}" stroke-width="1.8"/>
 <!-- near wing, swept -->
 <path d="M132 96 C146 66 176 48 208 46 C196 62 186 78 180 96 C168 104 148 104 132 96 Z" fill="#fdfbf3" stroke="${INK}" stroke-width="2.2"/>
 <!-- head -->
 <circle cx="114" cy="88" r="10" fill="#fdfbf3" stroke="${INK}" stroke-width="2.2"/>
 <path d="M104 88 l-12 4 12 5 z" fill="${GOLD}"/>
 <circle cx="110" cy="85" r="1.7" fill="${INK}"/>
 <!-- tail -->
 <path d="M222 118 l18 -6 -4 10 12 2 -26 8 z" fill="#efe6cf" stroke="${INK}" stroke-width="1.8"/>
 <!-- feet -->
 <path d="M150 124 l-3 8 M164 124 l3 8" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
 ${T(150,164,'الروح نازل مثل حمامة',10,'#8b7a58')}
`);
VIS['water-jars']=()=>frame(`
 ${[0,1,2,3,4,5].map(i=>{
   const x=42+i*37, big=i%2===0;
   const h=big?58:48, y=118-h;
   return `<path d="M${x} ${y} q-12 ${h*0.4} -6 ${h*0.7} q6 ${h*0.35} 6 ${h*0.35} q0 0 6 -${h*0.35} q6 -${h*0.3} -6 -${h*0.7} z" fill="#efe3c6" stroke="${INK}" stroke-width="2"/>
   <rect x="${x-9}" y="${y-8}" width="18" height="7" rx="3" fill="#e6d5b0" stroke="${INK}" stroke-width="1.8"/>`;
 }).join('')}
 <path d="M40 128 h222" stroke="${LINE}" stroke-width="2"/>
 <path d="M100 60 q30 -12 60 0" stroke="${GOLD}" stroke-width="2" fill="none" opacity=".7"/>
 ${T(150,164,'ست أجران حجرية للتطهير',10,'#8b7a58')}
 ${T(150,178,'بقت خمر فرح',10,'#8b7a58')}
`);
VIS['temple']=()=>frame(`
 <rect x="60" y="58" width="180" height="12" fill="#e6d5b0" stroke="${INK}" stroke-width="2"/>
 <path d="M60 58 l90 -26 90 26" fill="#efe3c6" stroke="${INK}" stroke-width="2.4"/>
 ${[0,1,2,3,4,5].map(i=>`<rect x="${72+i*30}" y="70" width="12" height="62" fill="#f7f2e4" stroke="${INK}" stroke-width="1.8"/>`).join('')}
 <rect x="52" y="132" width="196" height="10" fill="#e6d5b0" stroke="${INK}" stroke-width="2"/>
 <rect x="52" y="142" width="196" height="8" fill="#efe3c6" stroke="${INK}" stroke-width="1.6"/>
 <path d="M150 32 v-14 M138 26 h24" stroke="${GOLD}" stroke-width="2"/>
 ${T(150,176,'الهيكل: بيت الصلاة اللي بقى سوق',10,'#8b7a58')}
`);
VIS['serpent-pole']=()=>frame(`
 <path d="M150 40 v110" stroke="#8a6a3f" stroke-width="7" stroke-linecap="round"/>
 <path d="M150 44 c22 6 22 22 0 28 c-22 6 -22 22 0 28 c22 6 22 22 0 28" fill="none" stroke="${GOLD}" stroke-width="5" stroke-linecap="round"/>
 <circle cx="150" cy="40" r="6" fill="${GOLD}"/>
 <path d="M120 150 h60" stroke="${INK}" stroke-width="2"/>
 ${T(150,178,'حية النحاس على العمود',10,'#8b7a58')}
`);
VIS['well']=()=>frame(`
 <path d="M96 74 h108 l-10 16 H106 z" fill="#e6d5b0" stroke="${INK}" stroke-width="2"/>
 <path d="M110 90 v46 h80 V90" fill="none" stroke="${INK}" stroke-width="2.4"/>
 <path d="M110 110 h80 M110 126 h80" stroke="${LINE}" stroke-width="1.5"/>
 <ellipse cx="150" cy="96" rx="34" ry="7" fill="${SEA}" stroke="${INK}" stroke-width="1.6"/>
 <path d="M126 60 h48" stroke="#8a6a3f" stroke-width="5"/>
 <path d="M150 62 v22" stroke="${INK}" stroke-width="1.6"/>
 <path d="M140 84 h20 l-3 16 h-14 z" fill="#efe3c6" stroke="${INK}" stroke-width="2"/>
 ${T(150,168,'بئر يعقوب: ماء ما بيشبعش',10,'#8b7a58')}
`);
VIS['pool-bethesda']=()=>frame(`
 <rect x="70" y="60" width="160" height="80" rx="6" fill="${SEA}" stroke="${INK}" stroke-width="2.4"/>
 ${[0,1,2,3,4].map(i=>{const x=70+i*32;return `<rect x="${x}" y="52" width="6" height="96" fill="#efe3c6" stroke="${INK}" stroke-width="1.4"/>`;}).join('')}
 <path d="M70 52 h160 M70 148 h160" stroke="${INK}" stroke-width="2.4"/>
 ${T(150,172,'خمسة أروقة حوالين الماء',10,'#8b7a58')}
`);
VIS['bread-fish']=()=>frame(`
 ${[[100,80],[128,72],[156,80],[114,100],[144,100]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="15" ry="11" fill="#e8c98a" stroke="${INK}" stroke-width="1.8"/>`).join('')}
 <path d="M186 96 c18 -12 40 -12 52 0 c-12 12 -34 12 -52 0 z" fill="#cfe4e8" stroke="${INK}" stroke-width="2"/>
 <path d="M186 96 l-12 -9 v18 z" fill="#cfe4e8" stroke="${INK}" stroke-width="2"/>
 <path d="M96 130 c18 -12 40 -12 52 0 c-12 12 -34 12 -52 0 z" fill="#cfe4e8" stroke="${INK}" stroke-width="2"/>
 <path d="M96 130 l-12 -9 v18 z" fill="#cfe4e8" stroke="${INK}" stroke-width="2"/>
 <circle cx="230" cy="93" r="1.8" fill="${INK}"/>
 ${T(150,172,'خمس خبزات وسمكتين',10,'#8b7a58')}
`);
VIS['lamp']=()=>frame(`
 <path d="M96 112 c0 -18 18 -30 44 -30 c26 0 44 12 44 30 c0 18 -18 30 -44 30 c-26 0 -44 -12 -44 -30 z" fill="#e8d3a6" stroke="${INK}" stroke-width="2.2"/>
 <path d="M182 108 l24 -8 -4 18 -20 4 z" fill="#e8d3a6" stroke="${INK}" stroke-width="2"/>
 <path d="M206 100 c-6 -10 4 -16 4 -26 c10 10 10 20 2 26" fill="${GOLD}" stroke="#8a5f1e" stroke-width="1.4"/>
 <path d="M96 100 c-14 0 -20 8 -16 16 4 6 12 6 18 2" fill="none" stroke="${INK}" stroke-width="2.4"/>
 <ellipse cx="140" cy="104" rx="16" ry="6" fill="#f7e9c8" opacity=".9"/>
 <path d="M120 66 l-10 -10 M160 60 l10 -12" stroke="${GOLD}" stroke-width="1.8" opacity=".6"/>
 ${T(150,164,'سراج زيت: النور في الظلمة',10,'#8b7a58')}
`);
VIS['shepherd']=()=>frame(`
 <path d="M96 60 v96" stroke="#8a6a3f" stroke-width="4" stroke-linecap="round"/>
 <path d="M96 60 c-16 -2 -22 -16 -10 -24" fill="none" stroke="#8a6a3f" stroke-width="4" stroke-linecap="round"/>
 <ellipse cx="196" cy="112" rx="34" ry="22" fill="#f7f2e4" stroke="${INK}" stroke-width="2.2"/>
 <circle cx="228" cy="104" r="11" fill="#f7f2e4" stroke="${INK}" stroke-width="2.2"/>
 <path d="M170 132 v18 M190 134 v16 M208 134 v16 M220 132 v18" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
 <path d="M96 152 h140" stroke="${LINE}" stroke-width="2"/>
 ${T(150,178,'الراعي بيدّي نفسه عن الخراف',10,'#8b7a58')}
`);
VIS['wheat']=()=>frame(`
 <path d="M150 40 v110" stroke="#8a6a3f" stroke-width="3"/>
 ${[0,1,2,3,4].map(i=>`<ellipse cx="136" cy="${56+i*18}" rx="11" ry="7" fill="#e8c98a" stroke="${INK}" stroke-width="1.4" transform="rotate(-24 136 ${56+i*18})"/>
 <ellipse cx="164" cy="${64+i*18}" rx="11" ry="7" fill="#e8c98a" stroke="${INK}" stroke-width="1.4" transform="rotate(24 164 ${64+i*18})"/>`).join('')}
 <ellipse cx="150" cy="46" rx="9" ry="12" fill="#e8c98a" stroke="${INK}" stroke-width="1.4"/>
 ${T(150,172,'حبة الحنطة لازم تقع في الأرض',10,'#8b7a58')}
`);
VIS['tomb']=()=>frame(`
 <path d="M80 148 V96 c0 -30 24 -46 60 -46 h30 c26 0 50 16 50 46 v52 z" fill="#efe3c6" stroke="${INK}" stroke-width="2.4"/>
 <path d="M136 148 V112 c0 -14 10 -22 24 -22 s24 8 24 22 v36 z" fill="#5c6a63" stroke="${INK}" stroke-width="2"/>
 <circle cx="238" cy="120" r="30" fill="#d9cfb6" stroke="${INK}" stroke-width="2.4"/>
 <path d="M238 90 v60 M208 120 h60" stroke="${LINE}" stroke-width="1.5"/>
 ${T(150,176,'القبر والحجر: مشهد القيامة',10,'#8b7a58')}
`);
VIS['chains']=()=>frame(`
 <circle cx="118" cy="98" r="24" fill="none" stroke="#6f7d76" stroke-width="7"/>
 <circle cx="158" cy="98" r="24" fill="none" stroke="#6f7d76" stroke-width="7"/>
 <circle cx="198" cy="98" r="24" fill="none" stroke="#6f7d76" stroke-width="7"/>
 <path d="M76 98 h-16 M222 98 h16" stroke="#6f7d76" stroke-width="5" stroke-linecap="round"/>
 <rect x="60" y="82" width="12" height="32" rx="4" fill="none" stroke="#6f7d76" stroke-width="5"/>
 <rect x="228" y="82" width="12" height="32" rx="4" fill="none" stroke="#6f7d76" stroke-width="5"/>
 ${T(150,160,'قيود بولس: أسير يسوع المسيح',10,'#8b7a58')}
`);
VIS['cross']=()=>frame(`
 <path d="M150 34 v112 M112 74 h76" stroke="#8a6a3f" stroke-width="8" stroke-linecap="round"/>
 <circle cx="150" cy="74" r="17" fill="none" stroke="${RED}" stroke-width="3" stroke-dasharray="5 4"/>
 ${T(150,172,'الصليب: الرفع اللي جذب الجميع',10,'#8b7a58')}
`);
VIS['net-fish']=()=>frame(`
 <path d="M64 56 q86 26 172 0 q-8 66 -86 86 q-78 -20 -86 -86 z" fill="#eef4f2" stroke="${INK}" stroke-width="2"/>
 ${[0,1,2,3,4].map(i=>`<path d="M${72+i*7} 58 q${72-i*6} ${26+i*8} ${156-i*14} 0" fill="none" stroke="#b9cfc9" stroke-width="1"/>`).join('')}
 ${[0,1,2].map(i=>`<path d="M${86+i*26} 120 q${-6+i*4} 12 12 20" fill="none" stroke="#b9cfc9" stroke-width="1"/>`).join('')}
 <g transform="translate(112,96) rotate(-8)"><path d="M0 0 c10 -9 26 -9 34 0 c-8 9 -24 9 -34 0 z" fill="#8fb6bd" stroke="${INK}" stroke-width="1.6"/><path d="M0 0 l-8 -6 v12 z" fill="#8fb6bd" stroke="${INK}" stroke-width="1.6"/></g>
 <g transform="translate(154,110) rotate(6)"><path d="M0 0 c9 -8 24 -8 32 0 c-8 8 -23 8 -32 0 z" fill="#8fb6bd" stroke="${INK}" stroke-width="1.6"/><path d="M0 0 l-8 -6 v12 z" fill="#8fb6bd" stroke="${INK}" stroke-width="1.6"/></g>
 ${T(150,172,'شبكة فيها سمك كثير',10,'#8b7a58')}
`);
VIS['basin-towel']=()=>frame(`
 <path d="M96 96 h108 l-10 34 H106 z" fill="#e6d5b0" stroke="${INK}" stroke-width="2.2"/>
 <ellipse cx="150" cy="96" rx="54" ry="8" fill="${SEA}" stroke="${INK}" stroke-width="1.6"/>
 <path d="M210 60 h-16 v26 h-16" fill="none" stroke="${INK}" stroke-width="2.4"/>
 <path d="M214 52 q10 4 0 10 q-10 4 -16 -2" fill="#efe3c6" stroke="${INK}" stroke-width="1.8"/>
 <path d="M112 130 q30 26 76 4" fill="none" stroke="#fffdf8" stroke-width="9" stroke-linecap="round"/>
 <path d="M112 130 q30 26 76 4" fill="none" stroke="${LINE}" stroke-width="1.4"/>
 ${T(150,172,'الطست والمنشفة: غسل الأرجل',10,'#8b7a58')}
`);
VIS['rooster']=()=>frame(`
 <path d="M150 62 c-6 -12 8 -20 16 -12 c4 -12 18 -8 18 4" fill="${RED}" stroke="${INK}" stroke-width="1.6"/>
 <path d="M148 78 c-16 6 -22 26 -12 42 c10 16 34 16 44 2 c10 -16 4 -34 -12 -44 z" fill="#efe3c6" stroke="${INK}" stroke-width="2.2"/>
 <circle cx="176" cy="70" r="12" fill="#efe3c6" stroke="${INK}" stroke-width="2.2"/>
 <path d="M188 70 l10 4 -10 4" fill="${GOLD}"/>
 <circle cx="178" cy="67" r="1.8" fill="${INK}"/>
 <path d="M140 108 c-14 -10 -20 -2 -12 6" fill="none" stroke="${INK}" stroke-width="2.2"/>
 <path d="M160 122 v20 M176 122 v20" stroke="${GOLD}" stroke-width="2.6"/>
 ${T(150,176,'صياح الديك: تذكير بضعف بشري',10,'#8b7a58')}
`);
VIS['passover-lamb']=()=>frame(`
 <ellipse cx="128" cy="102" rx="42" ry="26" fill="#fdfbf3" stroke="${INK}" stroke-width="2.2"/>
 <circle cx="100" cy="90" r="13" fill="#fdfbf3" stroke="${INK}" stroke-width="2"/>
 <circle cx="118" cy="80" r="13" fill="#fdfbf3" stroke="${INK}" stroke-width="2"/>
 <circle cx="138" cy="78" r="13" fill="#fdfbf3" stroke="${INK}" stroke-width="2"/>
 <circle cx="156" cy="88" r="12" fill="#fdfbf3" stroke="${INK}" stroke-width="2"/>
 <circle cx="166" cy="102" r="12" fill="#fdfbf3" stroke="${INK}" stroke-width="2"/>
 <ellipse cx="178" cy="98" rx="11" ry="9" fill="#efe3c6" stroke="${INK}" stroke-width="2"/>
 <circle cx="182" cy="98" r="1.6" fill="${INK}"/>
 <path d="M104 126 v20 M122 128 v18 M142 128 v18 M158 126 v20" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
 <path d="M214 64 v60 M196 84 h36" stroke="${GOLD}" stroke-width="4" stroke-linecap="round"/>
 ${T(150,172,'خروف الفصح: الدم على القائمة',10,'#8b7a58')}
`);
VIS['vine']=()=>frame(`
 <path d="M150 160 V70" stroke="#8a6a3f" stroke-width="6" stroke-linecap="round"/>
 <path d="M150 96 c-30 -6 -44 -22 -50 -40 M150 110 c30 -4 46 -20 52 -38" fill="none" stroke="#4c7a52" stroke-width="3.4"/>
 <path d="M100 56 q14 -14 28 0 q-14 12 -28 0 z" fill="#6f9b6a" stroke="#3d6644" stroke-width="1.4"/>
 <path d="M202 72 q14 -14 28 0 q-14 12 -28 0 z" fill="#6f9b6a" stroke="#3d6644" stroke-width="1.4"/>
 <circle cx="118" cy="80" r="7" fill="#8a4a63"/><circle cx="128" cy="90" r="7" fill="#8a4a63"/>
 <circle cx="180" cy="92" r="7" fill="#8a4a63"/><circle cx="190" cy="80" r="7" fill="#8a4a63"/>
 ${T(150,178,'الكرمة والأغصان',10,'#8b7a58')}
`);

/* ================= DIAGRAMS ================= */
VIS['new-birth']=()=>svg('0 0 340 220',`
 <rect width="340" height="220" fill="#fbf7ec"/>
 <rect x="18" y="34" width="130" height="120" rx="12" fill="#f0ece0" stroke="${LINE}"/>
 ${T(83,58,'من تحت',12,'#8b7a58')}
 ${T(83,82,'ميلاد جسدي',11,INK)}
 ${T(83,104,'إصلاح ذاتي',11,INK)}
 ${T(83,126,'ما يقدرش',10,'#8b7a58')}
 <rect x="192" y="34" width="130" height="120" rx="12" fill="#e9f2ec" stroke="#cfe0d4"/>
 ${T(257,58,'من فوق',12,'#2c6b4c')}
 ${T(257,82,'ماء وروح',11,INK)}
 ${T(257,104,'حياة جديدة',11,INK)}
 ${T(257,126,'عطية من الله',10,'#2c6b4c')}
 <path d="M156 94 h28" stroke="${GOLD}" stroke-width="3"/>
 <path d="M184 94 l-10 -6 v12 z" fill="${GOLD}"/>
 ${T(170,190,'الميلاد من فوق مش تحسين، هو حياة جديدة من الله',10,'#8b7a58')}
`);
VIS['seven-signs']=hl=>{
 const items=['الماء خمرًا — ٢','شفاء ابن الملكي — ٤','شفاء المفلوج — ٥','إطعام الخمسة آلاف — ٦','المشي على البحر — ٦','شفاء الأعمى — ٩','قيامة لعازر — ١١'];
 return svg('0 0 340 268',`<rect width="340" height="268" fill="#fbf7ec"/>`+
  items.map((t,i)=>{
    const on=!hl||!hl.length||hl.includes('sign'+(i+1));
    const y=22+i*31;
    return `<g opacity="${on?1:.22}"><rect x="20" y="${y}" width="300" height="25" rx="7" fill="${on?'#eef3ec':'#f0ece0'}" stroke="${on?'#cfe0d4':LINE}"/>
    <circle cx="40" cy="${y+12.5}" r="8.5" fill="${on?GOLD:'#c9c0aa'}"/>${T(40,y+16,i+1,9,'#fff')}
    ${T(298,y+17,t,11,INK,'start')}</g>`;
  }).join('')+T(170,258,'آيات يوحنا السبع: علامات بتشاور على من هو',9,'#8b7a58'));
};
VIS['i-am']=()=>svg('0 0 340 230',`
 <rect width="340" height="230" fill="#fbf7ec"/>
 ${[['خبز الحياة','٦:٣٥'],['نور العالم','٨:١٢'],['باب الخراف','١٠:٧'],['الراعي الصالح','١٠:١١'],['القيامة والحياة','١١:٢٥'],['الطريق والحق والحياة','١٤:٦'],['الكرمة الحقيقية','١٥:١']]
   .map((x,i)=>{const col=i%2,row=(i-col)/2;const X=24+(1-col)*160,Y=22+row*46;
   return `<rect x="${X}" y="${Y}" width="140" height="36" rx="10" fill="#eef3ec" stroke="#cfe0d4"/>
   ${T(X+70,Y+16,x[0],10.5,INK)}${T(X+70,Y+30,'يوحنا '+x[1],8.5,GOLD)}`;}).join('')}
 ${T(170,222,'«أنا هو» — سبع إعلانات عن نفسه',9.5,'#8b7a58')}
`);
VIS['philemon-flow']=()=>svg('0 0 340 300',`
 <rect width="340" height="300" fill="#fbf7ec"/>
 ${[['١','ثناء ودعاء','بيبدأ من محبة فليمون وإيمانه'],
    ['٢','الطلب من باب المحبة','مش أمر، رغم إنه يقدر يأمر'],
    ['٣','أنسيمس بقى ابنًا','«الذي ولدته في قيودي»'],
    ['٤','من عبد لأخ','«لا كعبد في ما بعد»'],
    ['٥','«فاقبله نظيري»','بولس يتحمل الحساب مكانه']]
  .map((x,i)=>{const y=20+i*52;
   return `<g><rect x="20" y="${y}" width="300" height="42" rx="11" fill="${i===4?'#e9f2ec':'#f4ecd8'}" stroke="${i===4?'#cfe0d4':LINE}"/>
   <circle cx="42" cy="${y+21}" r="11" fill="${i===4?'#2c6b4c':GOLD}"/>${T(42,y+25,x[0],10,'#fff')}
   ${T(296,y+17,x[1],11,INK,'start')}${T(296,y+33,x[2],9,'#8b7a58','start')}</g>`+
   (i<4?`<path d="M170 ${y+42} v8" stroke="${LINE}" stroke-width="2"/>`:'');
  }).join('')}
`);
VIS['structure']=()=>svg('0 0 340 200',`
 <rect width="340" height="200" fill="#fbf7ec"/>
 <rect x="18" y="26" width="304" height="46" rx="10" fill="#f4ecd8" stroke="${LINE}"/>
 ${T(170,46,'المقدمة: الكلمة صار جسدا',11,INK)}${T(170,63,'يوحنا ١:١-١٨',9,GOLD)}
 <rect x="18" y="82" width="304" height="46" rx="10" fill="#eef3ec" stroke="#cfe0d4"/>
 ${T(170,102,'كتاب الآيات: سبع آيات',11,INK)}${T(170,119,'يوحنا ١:١٩ – ١٢:٥٠',9,GOLD)}
 <rect x="18" y="138" width="304" height="46" rx="10" fill="#f0e9f0" stroke="#dccfdc"/>
 ${T(170,158,'كتاب المجد: الآلام والقيامة',11,INK)}${T(170,175,'يوحنا ١٣ – ٢١',9,GOLD)}
`);

VIS['two-houses']=()=>svg('0 0 340 300',`
 <rect width="340" height="300" fill="#fbf7ec"/>
 ${Array.from({length:14}).map((_,i)=>{const x=14+i*23;return `<path d="M${x} 14 l-4 12" stroke="#a8c6cc" stroke-width="2" stroke-linecap="round"/>`;}).join('')}
 <path d="M170 34 V236" stroke="${LINE}" stroke-width="1.4" stroke-dasharray="5 6"/>
 <g transform="translate(170,0)">
  <rect x="10" y="40" width="150" height="196" rx="10" fill="#fdfbf3" stroke="${LINE}"/>
  <rect x="34" y="150" width="102" height="16" fill="#e6e0cf" stroke="${INK}" stroke-width="1.8"/>
  <path d="M34 166 h102 v70 h-102 z" fill="#efe8d6" stroke="${INK}" stroke-width="1.6"/>
  <path d="M34 186 h102 M34 206 h102" stroke="${LINE}" stroke-width="1"/>
  ${Array.from({length:6}).map((_,i)=>`<path d="M${40+i*17} 210 l12 22" stroke="#d9c9a6" stroke-width="1.4"/>`).join('')}
  ${T(85,228,'الصخر',9.5,'#8b7a58')}
  <rect x="46" y="100" width="78" height="50" fill="#f7f2e4" stroke="${INK}" stroke-width="2"/>
  <path d="M38 100 L85 72 L132 100 Z" fill="#e9dcc0" stroke="${INK}" stroke-width="2"/>
  <rect x="72" y="124" width="18" height="26" fill="#d9c9a6" stroke="${INK}" stroke-width="1.4"/>
  <rect x="98" y="112" width="16" height="14" fill="#cfe4e8" stroke="${INK}" stroke-width="1.2"/>
  ${T(85,262,'سمع الكلام وعمل',9.5,INK)}
</g>
 <g transform="translate(-170,0)">
  <rect x="180" y="40" width="150" height="196" rx="10" fill="#fdfbf3" stroke="${LINE}"/>
  <path d="M196 166 h118 v70 h-118 z" fill="#f6ecd2" stroke="#d9c9a6" stroke-width="1.4"/>
  ${Array.from({length:8}).map((_,i)=>`<circle cx="${206+i*15}" cy="${186+(i%3)*14}" r="1.7" fill="#cdbd9a"/>`).join('')}
  ${T(255,228,'الرمل / مجرى السيل',9.5,'#8b7a58')}
  <rect x="216" y="100" width="78" height="50" fill="#f7f2e4" stroke="${INK}" stroke-width="2"/>
  <path d="M208 100 L255 72 L302 100 Z" fill="#e9dcc0" stroke="${INK}" stroke-width="2"/>
  <rect x="242" y="124" width="18" height="26" fill="#d9c9a6" stroke="${INK}" stroke-width="1.4"/>
  <rect x="268" y="112" width="16" height="14" fill="#cfe4e8" stroke="${INK}" stroke-width="1.2"/>
  <path d="M250 150 l8 12 -10 10 8 14" fill="none" stroke="${RED}" stroke-width="2.2"/>
  <path d="M196 186 C226 176 258 194 314 180" fill="none" stroke="#8fb9c4" stroke-width="5" opacity=".85"/>
  ${T(255,164,'الأساس انكسر',9,'#8f3f33')}
  ${T(255,262,'سمع وما عملش',9.5,INK)}
</g>
 <rect x="6" y="272" width="328" height="24" fill="#fffdf8" opacity=".9"/>
 ${T(170,288,'نفس المطر على البيتين، والفرق في الأساس',9,'#8b7a58')}
`);

VIS['twelve-names']=()=>svg('0 0 340 300',`
 <rect width="340" height="300" fill="#fbf7ec"/>
 <rect x="236" y="16" width="104" height="56" rx="10" fill="#fdfbf3" stroke="${LINE}" stroke-width="1.4"/><text x="288" y="40" font-size="10.5" fill="INK" text-anchor="middle" font-weight="700">سمعان</text><text x="288" y="56" font-size="9" fill="#8b7a58" text-anchor="middle">بطرس</text>
 <rect x="124" y="16" width="104" height="56" rx="10" fill="#fdfbf3" stroke="${LINE}" stroke-width="1.4"/><text x="176" y="40" font-size="10.5" fill="INK" text-anchor="middle" font-weight="700">أندراوس</text><text x="176" y="56" font-size="9" fill="#8b7a58" text-anchor="middle">أخوه</text>
 <rect x="12" y="16" width="104" height="56" rx="10" fill="#fdfbf3" stroke="${LINE}" stroke-width="1.4"/><text x="64" y="40" font-size="10.5" fill="INK" text-anchor="middle" font-weight="700">يعقوب</text><text x="64" y="56" font-size="9" fill="#8b7a58" text-anchor="middle">بن زبدي</text>
 <rect x="236" y="80" width="104" height="56" rx="10" fill="#fdfbf3" stroke="${LINE}" stroke-width="1.4"/><text x="288" y="104" font-size="10.5" fill="INK" text-anchor="middle" font-weight="700">يوحنا</text><text x="288" y="120" font-size="9" fill="#8b7a58" text-anchor="middle">أخوه</text>
 <rect x="124" y="80" width="104" height="56" rx="10" fill="#fdfbf3" stroke="${LINE}" stroke-width="1.4"/><text x="176" y="104" font-size="10.5" fill="INK" text-anchor="middle" font-weight="700">فيلبس</text>
 <rect x="12" y="80" width="104" height="56" rx="10" fill="#fdfbf3" stroke="${LINE}" stroke-width="1.4"/><text x="64" y="104" font-size="10.5" fill="INK" text-anchor="middle" font-weight="700">برثولماوس</text>
 <rect x="236" y="144" width="104" height="56" rx="10" fill="#fdfbf3" stroke="${LINE}" stroke-width="1.4"/><text x="288" y="168" font-size="10.5" fill="INK" text-anchor="middle" font-weight="700">توما</text>
 <rect x="124" y="144" width="104" height="56" rx="10" fill="#fdfbf3" stroke="${LINE}" stroke-width="1.4"/><text x="176" y="168" font-size="10.5" fill="INK" text-anchor="middle" font-weight="700">متى</text><text x="176" y="184" font-size="9" fill="#8b7a58" text-anchor="middle">العشار</text>
 <rect x="12" y="144" width="104" height="56" rx="10" fill="#fdfbf3" stroke="${LINE}" stroke-width="1.4"/><text x="64" y="168" font-size="10.5" fill="INK" text-anchor="middle" font-weight="700">يعقوب</text><text x="64" y="184" font-size="9" fill="#8b7a58" text-anchor="middle">بن حلفى</text>
 <rect x="236" y="208" width="104" height="56" rx="10" fill="#fdfbf3" stroke="${LINE}" stroke-width="1.4"/><text x="288" y="232" font-size="10.5" fill="INK" text-anchor="middle" font-weight="700">لباوس</text><text x="288" y="248" font-size="9" fill="#8b7a58" text-anchor="middle">تداوس</text>
 <rect x="124" y="208" width="104" height="56" rx="10" fill="#fdfbf3" stroke="${LINE}" stroke-width="1.4"/><text x="176" y="232" font-size="10.5" fill="INK" text-anchor="middle" font-weight="700">سمعان</text><text x="176" y="248" font-size="9" fill="#8b7a58" text-anchor="middle">القانوي</text>
 <rect x="12" y="208" width="104" height="56" rx="10" fill="#fdf1ee" stroke="${RED}" stroke-width="2.2"/><text x="64" y="232" font-size="10.5" fill="INK" text-anchor="middle" font-weight="700">يهوذا</text><text x="64" y="248" font-size="9" fill="#8b7a58" text-anchor="middle">الإسخريوطي</text><path d="M26 246 l6 7 -7 6" fill="none" stroke="RED" stroke-width="1.8"/>
 <rect x="6" y="272" width="328" height="24" fill="#fffdf8" opacity=".9"/>
 ${T(170,288,'الاثنا عشر: إعادة تأسيس لأسباط إسرائيل الاثني عشر',9,'#8b7a58')}
`);

VIS['boat-sea']=()=>svg('0 0 340 240',`
 <rect width="340" height="240" fill="#fbf7ec"/>
 <rect x="0" y="150" width="340" height="90" fill="#dbe8ea"/>
 <path d="M0 150 H340" stroke="#a8c6cc" stroke-width="2"/>
 ${Array.from({length:5}).map((_,i)=>`<path d="M${-20+i*80} ${168+i*12} q20 -10 40 0 t40 0" fill="none" stroke="#8fb9c4" stroke-width="2.2" opacity=".8"/>`).join('')}
 <path d="M92 148 C100 186 240 186 248 148 C214 160 126 160 92 148 Z" fill="#efe3c6" stroke="${INK}" stroke-width="2.4"/>
 <path d="M96 148 H244" stroke="${INK}" stroke-width="2.4"/>
 <path d="M120 132 h18 v16 h-18 z" fill="#e9dcc0" stroke="${INK}" stroke-width="1.6"/>
 <path d="M170 150 V64" stroke="${INK}" stroke-width="2.6"/>
 <path d="M176 70 C204 92 210 118 206 144 L176 144 Z" fill="#fdfbf3" stroke="${INK}" stroke-width="2"/>
 <path d="M164 70 C140 92 134 118 138 144 L164 144 Z" fill="#f4ecd8" stroke="${INK}" stroke-width="2"/>
 <path d="M118 146 L96 168 M222 146 L244 168" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
 <path d="M120 132 q14 8 28 0 M196 132 q14 8 28 0" fill="none" stroke="${INK}" stroke-width="1.6" opacity=".6"/>
`);

/* ================= TIMELINES ================= */
VIS['feasts']=hl=>{
 const items=[['passover1','الفصح','٢:١٣'],['unnamed','عيد غير محدد','٥:١'],['passover2','الفصح','٦:٤'],['tabernacles','المظال','٧:٢'],['dedication','التجديد','١٠:٢٢'],['passover3','الفصح الأخير','١١:٥٥']].reverse();
 return svg('0 0 360 190',`<rect width="360" height="190" fill="#fbf7ec"/>
 <path d="M30 96 H330" stroke="${LINE}" stroke-width="3"/>
 ${items.map((it,i)=>{
   const x=38+i*56,on=!hl||!hl.length||hl.includes(it[0]);
   return `<g opacity="${on?1:.28}"><circle cx="${x}" cy="96" r="${on?8:6}" fill="${on?GOLD:'#c9c0aa'}" stroke="#fffdf8" stroke-width="2"/>
   ${T(x,78,it[1],9.5,INK)}${T(x,120,it[2],9,GOLD)}</g>`;
 }).join('')}
 ${T(180,160,'أعياد يوحنا: الخدمة مقسومة على مواسم العيد',9.5,'#8b7a58')}
 <path d="M20 40 h320" stroke="${LINE}" stroke-width="1" stroke-dasharray="3 5"/>
 ${T(180,32,'ثلاث سنوات خدمة',9,'#8b7a58')}
`);
};
VIS['passion-week']=()=>svg('0 0 360 210',`<rect width="360" height="210" fill="#fbf7ec"/>
 <path d="M28 60 H332" stroke="${LINE}" stroke-width="3"/>
 ${[['الأحد','الدخول'],['الاثنين','الهيكل'],['الثلاثاء','الأسئلة'],['الأربعاء','بيت عنيا'],['الخميس','العشاء'],['الجمعة','الصليب'],['السبت','القبر'],['الأحد','القيامة']].reverse()
  .map((d,i)=>{const x=32+i*43;
   return `<circle cx="${x}" cy="60" r="5.5" fill="${d[1]==='القيامة'?'#2c6b4c':GOLD}" stroke="#fffdf8" stroke-width="1.6"/>
   ${T(x,46,d[0],8.5,INK)}${T(x,84,d[1],8.5,'#8b7a58')}`;}).join('')}
 ${T(180,120,'الأسبوع الأخير: من الدخول للقيامة',10,'#8b7a58')}
 ${T(180,146,'يوحنا بيركّز على الساعة: «قد أتت الساعة ليتمجد ابن الإنسان»',9,'#8b7a58')}
`);
VIS['onesimus']=()=>svg('0 0 360 210',`<rect width="360" height="210" fill="#fbf7ec"/>
 <path d="M24 70 H336" stroke="${LINE}" stroke-width="3"/>
 ${[['كولوسي','عبد عند فليمون'],['الهروب','خسارة وظلم'],['روما','قابل بولس وآمن'],['الرجوع','مع تيخيكس والرسالة'],['بيت فليمون','الرسالة تُقرأ']].reverse()
  .map((d,i)=>{const x=44+i*68;
   return `<circle cx="${x}" cy="70" r="7" fill="${d[0]==='الرجوع'?'#2c6b4c':GOLD}" stroke="#fffdf8" stroke-width="2"/>
   ${T(x,54,d[0],9.5,INK)}${T(x,92,d[1],8.5,'#8b7a58')}`;}).join('')}
 ${T(180,140,'الرسالة بترافق الرجوع، مش بتسبقه',10,'#8b7a58')}
 ${T(180,164,'«لأنه ربما لأجل هذا افترق عنك إلى ساعة، لكي يكون لك إلى الأبد»',9,GOLD)}
`);

/* ================= JOHN 14 ================= */
VIS['fathers-house']=()=>svg('0 0 340 240',`
 <rect width="340" height="240" fill="#fbf7ec"/>
 <path d="M58 100 l112 -48 112 48" fill="#efe3c6" stroke="${INK}" stroke-width="2.4"/>
 <rect x="64" y="100" width="212" height="76" fill="#f7f2e4" stroke="${INK}" stroke-width="2.2"/>
 ${[[76,110],[128,110],[180,110],[232,110],[76,146],[232,146]].map(([x,y])=>
   `<rect x="${x}" y="${y}" width="40" height="26" rx="4" fill="#eef3ec" stroke="#cfe0d4" stroke-width="1.6"/>`).join('')}
 <rect x="152" y="142" width="44" height="34" rx="4" fill="#e6d5b0" stroke="${INK}" stroke-width="1.8"/>
 <circle cx="188" cy="160" r="2" fill="${INK}"/>
 ${T(170,34,'بيت الآب',11.5,INK)}
 ${T(238,200,'منازل كثيرة',9.5,GOLD)}
 <path d="M12 226 C60 222 108 202 150 180" stroke="${GOLD}" stroke-width="2.4" fill="none" stroke-dasharray="6 5"/>
 ${T(44,236,'الطريق',9.5,GOLD)}
`);
VIS['paraclete']=()=>svg('0 0 340 236',`
 <rect width="340" height="236" fill="#fbf7ec"/>
 <path d="M132 96 L92 58 M208 96 L248 58 M132 140 L92 180 M208 140 L248 180" stroke="#cfe0d4" stroke-width="2" stroke-dasharray="4 4"/>
 <circle cx="170" cy="118" r="44" fill="#eef3ec" stroke="#2c6b4c" stroke-width="2"/>
 ${T(170,112,'المعزي',12,INK)}${T(170,130,'باراكليتوس',9,GOLD)}
 <g>
  <rect x="8" y="16" width="144" height="42" rx="10" fill="#f4ecd8" stroke="${LINE}"/>
  ${T(80,36,'يعلّمكم كل شيء',10.5,INK)}${T(80,52,'يوحنا ١٤:٢٦',8.5,GOLD)}
  <rect x="188" y="16" width="144" height="42" rx="10" fill="#f4ecd8" stroke="${LINE}"/>
  ${T(260,36,'يذكّركم بكل ما قلته',10.5,INK)}${T(260,52,'يوحنا ١٤:٢٦',8.5,GOLD)}
  <rect x="8" y="180" width="144" height="42" rx="10" fill="#f4ecd8" stroke="${LINE}"/>
  ${T(80,200,'يمكث معكم إلى الأبد',10.5,INK)}${T(80,216,'يوحنا ١٤:١٦',8.5,GOLD)}
  <rect x="188" y="180" width="144" height="42" rx="10" fill="#f4ecd8" stroke="${LINE}"/>
  ${T(260,200,'يشهد لي',10.5,INK)}${T(260,216,'يوحنا ١٥:٢٦',8.5,GOLD)}
 </g>
`);

/* ================= JOHN 15 ================= */
VIS['abide']=()=>svg('0 0 340 220',`
 <rect width="340" height="220" fill="#fbf7ec"/>
 <path d="M296 14 C288 70 292 140 296 206" stroke="#8a6a3f" stroke-width="10" fill="none" stroke-linecap="round"/>
 ${T(248,200,'الكرمة',9.5,'#8b7a58')}
 <path d="M296 70 C250 56 200 62 150 58" stroke="#5f7f52" stroke-width="5" fill="none" stroke-linecap="round"/>
 <path d="M250 63 C244 48 230 42 218 44" stroke="#5f7f52" stroke-width="3" fill="none"/>
 <ellipse cx="216" cy="42" rx="12" ry="7" fill="#cfe0c4" stroke="#5f7f52" stroke-width="1.4"/>
 ${[[196,72],[214,64],[230,74]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="#7d5a8c" opacity=".85"/>`).join('')}
 ${T(176,36,'غصن بيثمر',10,INK)}
 <path d="M56 168 C92 160 118 166 142 158" stroke="#b9ab90" stroke-width="5" fill="none" stroke-linecap="round"/>
 <path d="M142 158 l10 4" stroke="#b9ab90" stroke-width="5" stroke-linecap="round"/>
 <ellipse cx="70" cy="186" rx="12" ry="7" fill="#e6ddc9" stroke="#b9ab90" stroke-width="1.4"/>
 ${T(96,200,'غصن انقطع فجف',10,'#8b7a58')}
 ${T(150,118,'«بدوني لا تقدرون أن تفعلوا شيئًا»',9,'#8b7a58')}
`);
VIS['friends']=()=>svg('0 0 340 220',`
 <rect width="340" height="220" fill="#fbf7ec"/>
 <rect x="178" y="12" width="154" height="34" rx="9" fill="#f4ecd8" stroke="${LINE}"/>
 ${T(255,34,'عبد',11.5,'#8b7a58')}
 <rect x="8" y="12" width="154" height="34" rx="9" fill="#eef3ec" stroke="#2c6b4c"/>
 ${T(85,34,'حبيب',11.5,'#2c6b4c')}
 ${[['ما يعرفش خطة سيده','يعرف كل ما سمعه من الآب',56],
    ['أداة بتنفّذ','شريك في الفكر',104],
    ['بيشتغل خوفًا','بيشتغل محبة',152]]
   .map(([a,b,y])=>`
   <rect x="178" y="${y}" width="154" height="40" rx="9" fill="#fbf7ec" stroke="${LINE}" stroke-dasharray="4 4"/>
   ${T(255,y+25,a,9.5,'#8b7a58')}
   <rect x="8" y="${y}" width="154" height="40" rx="9" fill="#f7fbf8" stroke="#cfe0d4"/>
   ${T(85,y+25,b,9.5,INK)}`).join('')}
 ${T(170,212,'«لا أعود أسميكم عبيدا... لكني قد سميتكم أحباء»',8.5,GOLD)}
`);

window.VIS=VIS;
