(() => {
'use strict';
const $=s=>document.querySelector(s);
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const groupNames={speech:'语音与音频算法',agent:'大模型与智能体',development:'其他研究与开发'};
let category='all';
function route(){const name=location.hash.slice(1)||'home';const current=['home','publications','projects','cv'].includes(name)?name:'home';document.querySelectorAll('[data-view]').forEach(el=>el.hidden=el.dataset.view!==current);document.querySelectorAll('[data-page]').forEach(el=>{const active=el.dataset.page===current;el.classList.toggle('active',active);if(active)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current');});document.title=`连鹏磊 | ${{home:'个人主页',publications:'论文与学术成果',projects:'研究与开源项目',cv:'简历'}[current]}`;document.querySelectorAll('video').forEach(v=>{if(current!=='projects')v.pause();});window.scrollTo(0,0);}
function videoMarkup(p){
 if(!p.video)return '';
 return `<figure class="project-demo"><video id="video-${escape(p.id)}" controls playsinline muted preload="none" poster="${escape(p.video.poster)}" aria-label="${escape(p.title)}实机演示"><source src="${escape(p.video.src)}" type="video/mp4">你的浏览器不支持视频播放，可通过下方链接打开演示。</video><figcaption>${escape(p.video.caption)}</figcaption><div class="demo-controls"><label for="speed-${escape(p.id)}">播放速度</label><select id="speed-${escape(p.id)}" data-video-speed="video-${escape(p.id)}"><option value="1">1× 原速</option><option value="1.5">1.5×</option><option value="2" selected>2× 推荐</option><option value="3">3×</option></select><a href="${escape(p.video.src)}" target="_blank" rel="noopener">打开视频 ↗</a></div><p class="demo-note">点击播放，默认静音；可通过播放器开启声音或全屏观看。</p></figure>`;
}
function render(){
 const query=$('#search').value.trim().toLowerCase();
 const list=window.PROJECTS.filter(p=>(category==='all'||p.group===category)&&[p.title,p.id,p.description,p.status,...p.tags].join(' ').toLowerCase().includes(query));
 document.querySelectorAll('#project-list video').forEach(v=>v.pause());
 $('#project-list').innerHTML=list.map((p,i)=>`${i===0||list[i-1].group!==p.group?`<h2 class="project-group-heading">${escape(groupNames[p.group])}</h2>`:''}<article class="project-entry" id="project-${escape(p.id)}"><div class="project-label">${escape(p.label.split(' / ')[0])} · ${escape(p.status)}</div><h3>${p.repoUrl?`<a href="${escape(p.repoUrl)}" target="_blank" rel="noopener noreferrer">${escape(p.title)}</a>`:escape(p.title)}</h3><p>${escape(p.description)}</p><div class="tags">${p.tags.map(t=>`<span>${escape(t)}</span>`).join('')}</div>${videoMarkup(p)}<details><summary>项目细节与展示范围</summary><ul>${p.highlights.map(t=>`<li>${escape(t)}</li>`).join('')}</ul><p class="boundary">${escape(p.boundary)}</p></details>${p.repoUrl?`<div class="project-links"><a href="${escape(p.repoUrl)}" target="_blank" rel="noopener noreferrer">GitHub 源码 ↗</a>${p.sourceUrl?`<a href="${escape(p.sourceUrl)}" target="_blank" rel="noopener noreferrer">代码说明 ↗</a>`:''}</div>`:''}</article>`).join('');
 $('#result-count').textContent=`显示 ${list.length} / ${window.PROJECTS.length} 个项目`;
 $('#empty-state').hidden=!!list.length;
 document.querySelectorAll('.project-demo video').forEach(v=>{v.defaultPlaybackRate=2;v.playbackRate=2;});
}
$('#project-list').addEventListener('change',e=>{const control=e.target.closest('[data-video-speed]');if(!control)return;const video=document.getElementById(control.dataset.videoSpeed);if(video){video.defaultPlaybackRate=Number(control.value);video.playbackRate=Number(control.value);}});
$('#project-list').addEventListener('ratechange',e=>{if(e.target.tagName!=='VIDEO')return;const control=document.querySelector(`[data-video-speed="${e.target.id}"]`);if(control)control.value=String(e.target.playbackRate);},true);
$('.filters').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;category=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(el=>{el.classList.toggle('active',el===b);el.setAttribute('aria-pressed',String(el===b));});render();});
$('#search').addEventListener('input',render);
function setTheme(theme){document.documentElement.dataset.theme=theme;$('#theme-toggle').setAttribute('aria-label',theme==='dark'?'切换浅色模式':'切换深色模式');$('#theme-toggle').textContent=theme==='dark'?'☾':'☼';}
try{setTheme(localStorage.getItem('portfolio-theme')||'light')}catch{setTheme('light')}
$('#theme-toggle').addEventListener('click',()=>{const theme=document.documentElement.dataset.theme==='dark'?'light':'dark';setTheme(theme);try{localStorage.setItem('portfolio-theme',theme)}catch{}});
$('#print-cv').addEventListener('click',()=>window.print());
window.addEventListener('hashchange',route);route();render();
})();
