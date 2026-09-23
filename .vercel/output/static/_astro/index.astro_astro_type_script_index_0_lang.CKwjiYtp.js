var e=[],t=!1,n=1,r=50,i=``,a=document.getElementById(`productsTableBody`),o=document.getElementById(`productModal`),s=document.getElementById(`productForm`),c=document.getElementById(`modalTitle`),l=document.getElementById(`addBtn`),u=document.getElementById(`closeModalBtn`),d=document.getElementById(`cancelBtn`),f=document.getElementById(`magazynSearch`),p=document.getElementById(`paginationControls`);f.addEventListener(`input`,e=>{i=e.target.value.trim(),n=1,_()});var m=async()=>{try{e=await(await fetch(`/api/products`)).json(),_()}catch(e){console.error(e),a.innerHTML=`<tr><td colspan="5" class="px-6 py-4 text-center text-sm text-red-500">Błąd podczas ładowania danych</td></tr>`}};function h(e,t){if(!e)return!0;let n=e.toLowerCase().trim().split(/\s+/).filter(Boolean);if(n.length===0)return!0;let r=t.toLowerCase(),i=r.split(/[\s/,\.\-\_\(\)]+/).filter(Boolean);return n.every(e=>!!(i.some(t=>t.startsWith(e))||e.length>=3&&r.includes(e)))}var g=()=>i?e.filter(e=>{let t=`${e.company||``} ${e.name||``} ${e.ral||``} RAL ${e.ral||``} ${e.location||``} ${e.weight||``}`;return h(i,t)}):e,_=()=>{let e=g(),t=Math.ceil(e.length/r)||1;n>t&&(n=t);let i=(n-1)*r,o=e.slice(i,i+r);if(o.length===0){a.innerHTML=`<tr><td colspan="7" class="px-6 py-4 text-center text-sm text-gray-500">Brak wyników</td></tr>`,p.innerHTML=``;return}a.innerHTML=o.map((e,t)=>`
      <tr>
        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
          ${i+t+1}
        </td>
        <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
          ${e.company||`EKOLAK`}
        </td>
        <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
          ${e.name}
        </td>
        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
          ${e.ral}
        </td>
        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
          ${e.weight}
        </td>
        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
          ${e.location||`-`}
        </td>
        <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
          <button class="text-indigo-600 hover:text-indigo-900 mr-3 edit-btn" data-slug="${e.slug}">Edytuj</button>
          <button class="text-red-600 hover:text-red-900 delete-btn" data-slug="${e.slug}">Usuń</button>
        </td>
      </tr>
    `).join(``),v(t),document.querySelectorAll(`.edit-btn`).forEach(e=>e.addEventListener(`click`,b)),document.querySelectorAll(`.delete-btn`).forEach(e=>e.addEventListener(`click`,x))},v=e=>{p.innerHTML=`
      <span class="mr-4">Strona ${n} z ${e}</span>
      <button id="prevPage" class="px-3 py-1 border border-gray-300 rounded-none bg-white disabled:opacity-50 hover:bg-gray-50" ${n===1?`disabled`:``}>Poprzednia</button>
      <button id="nextPage" class="px-3 py-1 border border-gray-300 rounded-none bg-white disabled:opacity-50 hover:bg-gray-50" ${n===e?`disabled`:``}>Następna</button>
    `;let t=document.getElementById(`prevPage`),r=document.getElementById(`nextPage`);t&&t.addEventListener(`click`,()=>{n>1&&(n--,_())}),r&&r.addEventListener(`click`,()=>{n<e&&(n++,_())})},y=(e=!1)=>{e?o.classList.remove(`hidden`):o.classList.add(`hidden`)};l.addEventListener(`click`,()=>{t=!1,c.textContent=`Dodaj nową farbę`,s.reset(),document.getElementById(`originalSlug`).value=``,y(!0)}),[u,d].forEach(e=>e.addEventListener(`click`,()=>y(!1))),s.addEventListener(`submit`,async e=>{e.preventDefault();let n=new FormData(s),r=Object.fromEntries(n.entries()),i=r.originalSlug;delete r.originalSlug,r.company=r.company||`EKOLAK`,r.ralName=r.ralName||r.ral,r.finish=r.finish||`Gładki mat`,r.price=r.price||`0`,r.swatch=r.swatch||`#000000`,r.category=r.category||`poliestrowe`,t?r.slug=i:r.slug=`${r.name}-${r.ral}`.toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-+|-+$/g,``)||`farba-${Date.now()}`;try{let e=t?`/api/products/${i}`:`/api/products`;(await fetch(e,{method:t?`PUT`:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify(r)})).ok?(y(!1),m()):alert(`Wystąpił błąd podczas zapisywania`)}catch(e){console.error(e),alert(`Błąd sieci`)}});var b=n=>{let r=n.target.dataset.slug,i=e.find(e=>e.slug===r);if(!i)return;t=!0,c.textContent=`Edytuj farbę`;let a=document.getElementById(`company`),o=document.getElementById(`name`),s=document.getElementById(`ral`),l=document.getElementById(`weight`),u=document.getElementById(`location`);a&&(a.value=i.company||`EKOLAK`),o&&(o.value=i.name||``),s&&(s.value=i.ral||``),l&&(l.value=i.weight||``),u&&(u.value=i.location||``),document.getElementById(`originalSlug`).value=r,y(!0)},x=async e=>{if(!confirm(`Czy na pewno chcesz usunąć tę farbę?`))return;let t=e.target.dataset.slug;try{(await fetch(`/api/products/${t}`,{method:`DELETE`})).ok?m():alert(`Błąd usuwania`)}catch(e){console.error(e),alert(`Błąd sieci`)}};m();