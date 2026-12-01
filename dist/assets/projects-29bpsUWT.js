import{n as e,r as t,t as n}from"./script-Cl4_xnoG.js";var r,i=t((()=>{r=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:`open`}),this.lastTap=0}connectedCallback(){this.render()}static get observedAttributes(){return[`title`,`description`,`tech`,`image`,`acronym`]}attributeChangedCallback(){this.shadowRoot.hasChildNodes()&&this.render()}createSafeElement(e,t=``,n=``){let r=document.createElement(e);return t&&(r.textContent=t),n&&(r.className=n),r}render(){this.shadowRoot.replaceChildren();let e=document.createElement(`style`);e.textContent=`
            :host {
                display: block;
                margin-bottom: 40px;
            }
            article {
                overflow: auto;
                transition: transform 0.2s ease, background-color 0.2s ease;
                border-radius: 8px;
                padding: 10px;
            }
            h2 {
                color: rgb(30, 41, 53);
                margin-top: 0;
            }
            img {
                float: left;
                margin: 0 20px 10px 0;
                width: 250px;
                height: auto;
                border-radius: 8px;
                border: 1px solid rgb(226, 232, 240);
            }
            p {
                color: rgb(51, 69, 85);
                line-height: 1.6;
            }
            .tech-tags {
                margin-top: 10px;
            }
            .tag {
                background: #e0f2f1;
                color: #00796b;
                padding: 4px 10px;
                border-radius: 15px;
                font-size: 0.8rem;
                margin-right: 5px;
                display: inline-block;
            }
            .badge {
                display: inline-block;
                background: rgb(14, 142, 165);
                color: white;
                font-weight: bold;
                letter-spacing: 2px;
                padding: 4px 10px;
                border-radius: 6px;
                font-size: 0.85rem;
                margin-bottom: 8px;
            }
        `;let t=this.getAttribute(`title`)||`Untitled Project`,n=this.getAttribute(`description`)||``,r=this.getAttribute(`tech`)||``,i=r?r.split(`,`).map(e=>e.trim()):[],a=this.getAttribute(`image`)||`placeholder.png`,o=this.getAttribute(`acronym`)||``,s=document.createElement(`article`);s.className=`project-item`,s.addEventListener(`touchstart`,()=>{let e=Date.now();e-this.lastTap<300&&(s.style.backgroundColor=s.style.backgroundColor===`rgb(224, 242, 254)`?``:`rgb(224, 242, 254)`),this.lastTap=e},{passive:!0});let c=this.createSafeElement(`h2`,t),l=document.createElement(`img`);l.src=a,l.srcset=`${a} 600w, ${a} 1200w`,l.sizes=`(max-width: 600px) 100vw, 50vw`,l.alt=t,l.onerror=()=>{l.src=`placeholder.png`,l.srcset=``};let u=this.createSafeElement(`p`,n),d=this.createSafeElement(`div`,``,`tech-tags`);i.forEach(e=>{let t=this.createSafeElement(`span`,e,`tag`);d.appendChild(t)});let f=this.createSafeElement(`span`,o,`badge`);s.append(...o?[f]:[],c,l,u,d),this.shadowRoot.append(e,s)}},customElements.define(`project-card`,r)})),a,o=t((()=>{a=class e{#e;constructor({title:t,description:n,technologiesUsed:r=[],image:i,currentId:a}){this.#e=a??Date.now(),this.title=String(t??``).trim(),this.description=String(n??``).trim(),this.technologiesUsed=e.dedupeTags(r),this.image=i||`placeholder.png`,this.#t()}static dedupeTags(e){let t=Array.isArray(e)?e:String(e??``).split(`,`),n=new Set,r=[];for(let e of t){let t=String(e).trim(),i=t.toLowerCase();i&&!n.has(i)&&(n.add(i),r.push(t))}return r}#t(){let e=[];if(this.title?this.title.length>80&&e.push(`Title must be 80 characters or fewer.`):e.push(`Title is required.`),this.description?this.description.length<10&&e.push(`Description must be at least 10 characters.`):e.push(`Description is required.`),this.technologiesUsed.length===0?e.push(`Add at least one technology tag.`):this.technologiesUsed.some(e=>e.length>30)&&e.push(`Each technology tag must be 30 characters or fewer.`),e.length>0)throw Error(e.join(` `))}get ID(){return this.#e}getDetails(){return{title:this.title,description:this.description,tech:this.technologiesUsed,image:this.image}}toJSON(){return{currentId:this.#e,title:this.title,description:this.description,technologiesUsed:this.technologiesUsed,image:this.image}}}}));function s(e){let t=String(e).trim().toLowerCase();return Object.hasOwn(d,t)?d[t]:f}function c(e){let t={};return e.forEach(e=>{(e.technologiesUsed||[]).forEach(n=>{let r=n.trim().toLowerCase();t[r]||(t[r]=[]),t[r].push(e.title)})}),t}function l(e){let t={};return e.forEach(e=>{let n=new Set;(e.technologiesUsed||[]).forEach(e=>{let r=e.trim(),i=r.toLowerCase();if(!i||n.has(i))return;n.add(i);let a=s(i);t[a]??={},t[a][i]??={name:r,count:0},t[a][i].count++})}),t}function u(e){return((e||``).match(/[A-Za-z]+/g)||[]).map(e=>e[0].toUpperCase()).join(``)||`?`}var d,f,p=t((()=>{d=Object.freeze({arduino:`Hardware`,esp32:`Hardware`,cnc:`Hardware`,"3d printing":`Hardware`,"raspberry pi":`Hardware`,html:`Web`,html5:`Web`,css:`Web`,css3:`Web`,"node.js":`Web`,express:`Web`,javascript:`Language`,typescript:`Language`,python:`Language`,"c++":`Language`,c:`Language`,java:`Language`}),f=`Other`})),m=e((()=>{i(),o(),p();var e=`submittedProjects`,t=[`Hardware`,`Web`,`Language`,`Other`],n=[],r=s();function s(){try{let t=JSON.parse(localStorage.getItem(e)||`[]`),n=[];return t.forEach(e=>{try{n.push(new a(e))}catch(e){console.warn(`Skipped invalid saved project:`,e.message)}}),n}catch(e){return console.warn(`Could not read saved projects:`,e),[]}}function d(){try{localStorage.setItem(e,JSON.stringify(r))}catch(e){console.error(`Could not save projects:`,e)}}document.addEventListener(`DOMContentLoaded`,async()=>{let e=document.getElementById(`project-display-area`),i=document.getElementById(`project-submission-form`),o=document.getElementById(`submission-status`),s=document.getElementById(`project-search`),f=document.getElementById(`tech-usage`);async function p(){try{return(await(await fetch(`/api/csrf-token`)).json()).csrfToken}catch(e){return console.error(`Failed to obtain CSRF Token:`,e),null}}function m(e){return{title:e.title||`Untitled`,description:e.description||e.desc||``,image:e.image||`profile.jpg`,technologiesUsed:e.technologiesUsed||e.tech||[]}}async function h(){try{let e=await fetch(`/api/projects`),t=e.headers.get(`content-type`);if(!e.ok||!t||!t.includes(`application/json`))throw TypeError(`Server returned non-JSON response`);n=[...(await e.json()).map(m),...r],g(n),_()}catch(t){console.error(`Fetch Error:`,t),e.textContent=`Error loading projects from server.`}}function g(t){if(e.replaceChildren(),t.length===0){let t=document.createElement(`p`);t.textContent=`No projects found.`,e.appendChild(t)}else t.forEach(t=>{let n=document.createElement(`project-card`);n.setAttribute(`title`,t.title),n.setAttribute(`description`,t.description),n.setAttribute(`tech`,t.technologiesUsed.join(`,`)),n.setAttribute(`image`,t.image),n.setAttribute(`acronym`,u(t.title)),e.appendChild(n)})}function _(){if(!f)return;f.replaceChildren();let e=l(n);t.filter(t=>e[t]).forEach(t=>{let n=Object.values(e[t]).sort((e,t)=>t.count-e.count||e.name.localeCompare(t.name)).map(e=>`${e.name} (${e.count})`).join(`, `),r=document.createElement(`li`);r.className=`asideText`;let i=document.createElement(`strong`);i.textContent=t,r.append(i,`: ${n}`),f.appendChild(r)})}s.addEventListener(`input`,()=>{let e=s.value.trim().toLowerCase();if(!e){g(n);return}let t=c(n),r=new Set;Object.keys(t).forEach(n=>{n.includes(e)&&t[n].forEach(e=>r.add(e))}),g(n.filter(e=>r.has(e.title)))});function v(e,t){o.textContent=e,o.style.color=t}i.addEventListener(`submit`,async e=>{e.preventDefault();let t;try{t=new a({title:document.getElementById(`new-title`).value,description:document.getElementById(`new-desc`).value,technologiesUsed:document.getElementById(`new-tech`).value})}catch(e){v(`Failed: `+e.message,`red`);return}if(n.some(e=>e.title.toLowerCase()===t.title.toLowerCase())){v(`Failed: A project with that title already exists.`,`red`);return}let o=await p();if(!o)v(`Security token missing.`,`red`);else try{let e=await fetch(`/api/projects`,{method:`POST`,headers:{"Content-Type":`application/json`,"csrf-token":o},body:JSON.stringify({title:t.title,desc:t.description,tech:t.technologiesUsed})});e.ok?(r.push(t),d(),n.push(t),s.value=``,g(n),_(),i.reset(),v(`Project added successfully!`,`green`)):v(`Failed: `+((await e.json()).errors?.map(e=>e.msg).join(`, `)||`Error`),`red`)}catch{v(`Server communication error.`,`red`)}}),h()})}));n(),m();