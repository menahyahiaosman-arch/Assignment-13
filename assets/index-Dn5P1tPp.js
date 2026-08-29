(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const d of r.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&a(d)}).observe(document,{childList:!0,subtree:!0});function o(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(s){if(s.ep)return;s.ep=!0;const r=o(s);fetch(s.href,r)}})();const k="kanban_tasks",S=[{status:"todo",title:"To Do",icon:"clipboard",iconBg:"bg-slate-100",iconColor:"text-slate-500"},{status:"progress",title:"In Progress",icon:"progress",iconBg:"bg-amber-50",iconColor:"text-amber-500"},{status:"completed",title:"Completed",icon:"check",iconBg:"bg-emerald-50",iconColor:"text-emerald-500"}];let u=q();const E=document.querySelector("#app");if(!E)throw new Error("App element was not found.");const C=E;function q(){const e=localStorage.getItem(k);if(!e)return[];try{const t=JSON.parse(e);return Array.isArray(t)?t:[]}catch{return[]}}function L(){localStorage.setItem(k,JSON.stringify(u))}function A(){return`${Date.now()}-${Math.random().toString(36).substring(2,11)}`}function x(e){const t=document.createElement("div");return t.textContent=e,t.innerHTML}function M(e){return u.filter(t=>t.status===e)}function B(e){const t=Math.floor((Date.now()-e)/1e3);if(t<60)return"just now";const o=Math.floor(t/60);if(o<60)return`${o}m ago`;const a=Math.floor(o/60);return a<24?`${a}h ago`:`${Math.floor(a/24)}d ago`}function g(e){return{logo:`
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="4" width="18" height="16" rx="2"></rect>
        <path d="M12 4v16"></path>
      </svg>
    `,plus:`
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">
        <path d="M12 5v14"></path>
        <path d="M5 12h14"></path>
      </svg>
    `,save:`
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
  >
    <title>save-rounded</title>
    <path
      fill="currentColor"
      d="M5.616 20q-.691 0-1.153-.462T4 18.384V5.616q0-.691.463-1.153T5.616 4h10.29q.323 0 .628.13q.305.132.522.349l2.465 2.465q.218.218.348.522q.131.305.131.628v10.29q0 .691-.462 1.154T18.384 20zm7.798-4.048q.586-.586.586-1.414t-.587-1.413T12 12.539t-1.413.586T10 14.538t.587 1.414t1.413.586t1.414-.586M7.576 9.769h5.808q.348 0 .578-.23t.23-.577V7.577q0-.348-.23-.578t-.578-.23H7.577q-.348 0-.578.23t-.23.578v1.385q0 .348.23.578t.578.23"
    />
  </svg>
`,clipboard:`
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="0.75em"
    height="1em"
    viewBox="0 0 384 512"
  >
    <title>clipboard-list</title>
    <path
      fill="currentColor"
      d="M192 0c-41.8 0-77.4 26.7-90.5 64H64C28.7 64 0 92.7 0 128v320c0 35.3 28.7 64 64 64h256c35.3 0 64-28.7 64-64V128c0-35.3-28.7-64-64-64h-37.5C269.4 26.7 233.8 0 192 0m0 64a32 32 0 1 1 0 64a32 32 0 1 1 0-64M72 272a24 24 0 1 1 48 0a24 24 0 1 1-48 0m104-16h128c8.8 0 16 7.2 16 16s-7.2 16-16 16H176c-8.8 0-16-7.2-16-16s7.2-16 16-16M72 368a24 24 0 1 1 48 0a24 24 0 1 1-48 0m88 0c0-8.8 7.2-16 16-16h128c8.8 0 16 7.2 16 16s-7.2 16-16 16H176c-8.8 0-16-7.2-16-16"
    />
  </svg>
`,progress:`
  <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 512 512"><title xmlns="">spinner</title><path fill="currentColor" d="M304 48a48 48 0 1 0-96 0a48 48 0 1 0 96 0m0 416a48 48 0 1 0-96 0a48 48 0 1 0 96 0M48 304a48 48 0 1 0 0-96a48 48 0 1 0 0 96m464-48a48 48 0 1 0-96 0a48 48 0 1 0 96 0M142.9 437A48 48 0 1 0 75 369.1a48 48 0 1 0 67.9 67.9m0-294.2A48 48 0 1 0 75 75a48 48 0 1 0 67.9 67.9zM369.1 437a48 48 0 1 0 67.9-67.9a48 48 0 1 0-67.9 67.9"/></svg>
`,check:`
      <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 512 512"><title xmlns="">circle-check</title><path fill="currentColor" d="M256 512a256 256 0 1 0 0-512a256 256 0 1 0 0 512m113-303L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"/></svg>
    `,folder:`
      <svg width="58" height="58" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h4l2 2H18.5A2.5 2.5 0 0 1 21 8.5v1H3v-3Z"></path>
        <path d="M3 9.5h18l-2 7.5a2.5 2.5 0 0 1-2.4 1.8H5.4A2.5 2.5 0 0 1 3 17V9.5Z"></path>
      </svg>
    `,edit:`
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 20h9"></path>
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"></path>
      </svg>
    `,trash:`
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 6h18"></path>
        <path d="M8 6V4h8v2"></path>
        <path d="M19 6l-1 15H6L5 6"></path>
        <path d="M10 11v6"></path>
        <path d="M14 11v6"></path>
      </svg>
    `,close:`
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
        <path d="M6 6l12 12"></path>
        <path d="M18 6 6 18"></path>
      </svg>
    `}[e]}function H(e){const t=e.priority==="High"?"bg-[#fff0f0] text-[#ef4444]":e.priority==="Medium"?"bg-[#fff4df] text-[#d97706]":"bg-[#edf5ff] text-[#3b82f6]",o=e.priority==="High"?"bg-[#ef4444]":e.priority==="Medium"?"bg-[#f59e0b]":"bg-[#3b82f6]",a=Math.max(1,u.findIndex(p=>p.id===e.id)+1).toString().padStart(3,"0"),s=B(e.createdAt);let r="";e.dueDate&&(r=new Date(`${e.dueDate}T00:00:00`).toLocaleDateString("en-US",{month:"short",day:"numeric"}));let d="";e.status==="todo"&&(d=`
      <button
        type="button"
        data-start="${e.id}"
        class="flex h-[40px] items-center gap-2 rounded-[10px] bg-[#fff1c7] px-[14px] text-[14px] font-semibold text-[#c76500] transition hover:bg-[#ffe9aa]"
      >
        <i class="fa-solid fa-play text-[12px]"></i>
        Start
      </button>

      <button
        type="button"
        data-complete="${e.id}"
        class="flex h-[40px] items-center gap-2 rounded-[10px] bg-[#c9f7df] px-[14px] text-[14px] font-semibold text-[#087f5b] transition hover:bg-[#b5f1d1]"
      >
        <i class="fa-solid fa-check text-[12px]"></i>
        Complete
      </button>
    `),e.status==="progress"&&(d=`
      <button
        type="button"
        data-todo="${e.id}"
        class="flex h-[40px] items-center gap-2 rounded-[10px] bg-[#eef3f9] px-[14px] text-[14px] font-semibold text-[#526681] transition hover:bg-[#e2e9f2]"
      >
        <i class="fa-solid fa-arrow-rotate-left text-[12px]"></i>
        To Do
      </button>

      <button
        type="button"
        data-complete="${e.id}"
        class="flex h-[40px] items-center gap-2 rounded-[10px] bg-[#c9f7df] px-[14px] text-[14px] font-semibold text-[#087f5b] transition hover:bg-[#b5f1d1]"
      >
        <i class="fa-solid fa-check text-[12px]"></i>
        Complete
      </button>
    `),e.status==="completed"&&(d=`
      <button
        type="button"
        data-todo="${e.id}"
        class="flex h-[40px] items-center gap-2 rounded-[10px] bg-[#eef3f9] px-[14px] text-[14px] font-semibold text-[#526681] transition hover:bg-[#e2e9f2]"
      >
        <i class="fa-solid fa-arrow-rotate-left text-[12px]"></i>
        To Do
      </button>

      <button
        type="button"
        data-start="${e.id}"
        class="flex h-[40px] items-center gap-2 rounded-[10px] bg-[#fff1c7] px-[14px] text-[14px] font-semibold text-[#c76500] transition hover:bg-[#ffe9aa]"
      >
        <i class="fa-solid fa-play text-[12px]"></i>
        Start
      </button>
    `);const i=M(e.status),l=i.findIndex(p=>p.id===e.id)===i.length-1;return`
    <article
      class="task-card group relative mx-[10px] mb-3 rounded-[10px] border border-[#e7ebf1] ${e.dueDate?l?"border-t-[3px] border-r-[3px] border-t-[#FFE2E2] border-r-[#FFE2E2]":"border-t-[3px] border-r-[3px] border-b-[3px] border-t-[#FFE2E2] border-r-[#FFE2E2] border-b-[#FFE2E2]":""} bg-white px-[13px] pb-[10px] pt-[14px] shadow-sm"



      <!-- Edit / Delete -->

      <div
        class="absolute right-4 top-4 flex gap-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      >

        <button
          type="button"
          data-edit="${e.id}"
          class="flex h-8 w-8 cursor-default items-center justify-center rounded-lg text-slate-400 transition-all duration-200 hover:bg-[#f0edff] hover:text-[#6658ff]"
          aria-label="Edit task"
        >
          <svg xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 12 12">
            <path
              fill="currentColor"
              d="M7.736 1.56a1.914 1.914 0 0 1 2.707 2.708l-.234.234l-2.707-2.707zm-.941.942L1.65 7.646a.5.5 0 0 0-.136.255l-.504 2.5a.5.5 0 0 0 .588.59l2.504-.5a.5.5 0 0 0 .255-.137l5.145-5.145z"
            />
          </svg>
        </button>

        <button
          type="button"
          data-delete="${e.id}"
          class="flex h-8 w-8 cursor-default items-center justify-center rounded-lg text-slate-400 transition-all duration-200 hover:bg-[#fff0f0] hover:text-[#ef4444]"
          aria-label="Delete task"
        >
          <svg xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 16 16">
            <path
              fill="currentColor"
              d="M2.5 1a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1H3v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4h.5a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zm3 4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5M8 5a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7A.5.5 0 0 1 8 5m3 .5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 1 0"
            />
          </svg>
        </button>

      </div>

      <!-- Task Number -->

      <div class="flex items-center gap-2 text-[13px] font-semibold text-[#91a5c1]">
        <span class="h-[10px] w-[10px] rounded-full bg-[#cbd8e8]"></span>
        <span>#${a}</span>
      </div>

      <!-- Title -->

      <h3
        class="mt-[10px] break-words text-[15px] font-semibold leading-[22px] text-[#17233c]"
      >
        ${x(e.title)}
      </h3>

      <!-- Description -->

      ${e.description?`
            <p
              class="mt-[10px] break-words text-[15px] leading-[22px] text-[#526681]"
            >
              ${x(e.description)}
            </p>
          `:""}

<!-- Priority -->

<div class="mt-[15px] flex items-center gap-[10px]">

  <span
    class="inline-flex h-[25px] items-center gap-[6px] rounded-full px-[9px] text-[11px] font-semibold uppercase ${t}"
  >
    <span class="h-[7px] w-[7px] rounded-full ${o}"></span>

    ${e.priority==="High"?"HIGH PRIORITY":e.priority==="Medium"?"MEDIUM":"LOW"}
  </span>

  ${e.dueDate?`
      <span 
        class="inline-flex h-[25px] items-center gap-[6px] rounded-full bg-[#ffe0e0] px-[9px] text-[12px] font-semibold uppercase text-[#ef4444]"
      >
        <i class="fa-solid fa-triangle-exclamation text-[12px]"></i> 
        OVERDUE
      </span>
    `:""}

</div>

      <!-- Due Date + Time -->

      <div class="mt-[15px] flex items-center gap-[8px] text-[14px]">

        ${e.dueDate?`
 <div 
  class="flex items-center gap-[7px] text-[#ef4444]"
> 
  <i class="fa-regular fa-calendar"></i> 
  <span>${r}</span> 
</div>

              <span class="text-[#cbd5e1]">|</span>
            `:""}

        <div class="flex items-center gap-[7px] text-[#91a5c1]">
          <i class="fa-regular fa-clock"></i>
          <span>${s}</span>
        </div>

      </div>

      <!-- Divider -->

      <div class="my-[10px] border-t border-[#edf1f6]"></div>

      <!-- Buttons -->

      <div class="flex gap-[10px]">
        ${d}
      </div>

    </article>
  `}function I(){return`
    <div class="flex h-full flex-col items-center justify-start pt-[70px] text-center">

      <div class="text-[#b8c5d4]">
        <i class="fa-regular fa-folder-open text-[36px]"></i>
      </div>

      <p class="mt-2 text-sm font-medium text-slate-400 text-[14px]">
        No tasks yet
      </p>

      <button
        type="button"
        data-empty-add
        class="mt-1 text-xs text-slate-400 text-[12px] transition "
      >
        Click + to add one
      </button>

    </div>
  `}function j(e){const t=M(e.status);return`
    <section
  class="kanban-column flex  flex-1 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
  data-status="${e.status}"
>


      <div class="flex shrink-0 items-center gap-3">

        <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${e.iconBg} ${e.iconColor}">
          ${g(e.icon)}
        </div>

        <div>

          <h2 class="text-lg font-semibold text-slate-800">
            ${e.title}
          </h2>

          <p class="text-xs text-slate-400">
            ${t.length}
            ${t.length===1?"task":"tasks"}
          </p>

        </div>

      </div>

    <div
  class="mt-4 flex-1 pr-1"
  data-task-list
>
  ${t.length>0?t.map(H).join(""):I()}
</div>

    </section>
  `}function O(e){const t=!!e,o=(e==null?void 0:e.title)??"",a=(e==null?void 0:e.description)??"";return e==null||e.status,`
<div
  id="modal-backdrop"
  class="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/45 px-4"
>

      <div
        class="modal-box w-full max-w-[530px] overflow-hidden rounded-[22px] bg-white shadow-[0_20px_55px_rgba(0,0,0,0.22)]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >

        <!-- =================================================
             MODAL HEADER
        ================================================== -->

        <div
          class="flex h-[72px] items-center justify-between border-b border-[#e1e6ee] px-[26px]"
        >

          <h2
            id="modal-title"
            class="text-[18px] font-semibold tracking-[-0.3px] text-[#202d44]"
          >
            ${t?"Edit Task":"Create New Task"}
          </h2>

          <button
            type="button"
            data-close-modal
            class="flex h-[35px] w-[35px] items-center justify-center rounded-full text-[#8da1bd] transition hover:bg-[#f1f4f8] hover:text-[#526681]"
            aria-label="Close modal"
          >
            ${g("close")}
          </button>

        </div>

        <!-- =================================================
             MODAL BODY
        ================================================== -->

        <form
          id="task-form"
           novalidate
          class="px-[26px] pb-[14px] pt-[14px]"
        >

          <input
            type="hidden"
            id="task-id"
            value="${x((e==null?void 0:e.id)??"")}"
          />

          <!-- =================================================
               TASK TITLE
          ================================================== -->

          <div class="mb-[14px]">

            <label
              for="task-title"
              class="mb-[8px] flex items-center gap-[8px] text-[14px] font-medium text-[#314158]"
            >

              <span class="text-[16px] font-bold leading-none text-[#8ca3c0]">
                <i class="fa-solid fa-heading"></i>
              </span>

              <span>
                Task Title
                <span class="text-[#ed4e51]">*</span>
              </span>

            </label>
<input
  id="task-title"
  name="title"
  type="text"
  required
  maxlength="100"
  autocomplete="off"
  value="${x(o)}"
  placeholder="What needs to be done?"
  class="h-[52px] w-full rounded-[13px] border border-[#cbd7e7] bg-white px-[19px] text-[16px] text-[#30415c] outline-none placeholder:text-[#91a5c1] transition-colors focus:border-4 focus:border-[#6658ff]"
/>

<p
  id="task-title-error"
  class="mt-[4px] hidden text-[12px] font-medium text-[#ef4444]"
>
  Title must be at least 3 characters
</p>

 

          </div>

          <!-- =================================================
               PRIORITY + DUE DATE
          ================================================== -->

          <div class="mb-[14px] grid grid-cols-2 gap-[20px]">

            <!-- PRIORITY -->

            <div>

              <label
                for="task-priority"
                class="mb-[8px] flex items-center gap-[8px] text-[14px] font-medium text-[#314158]"
              >

                <span class="text-[14px] leading-none text-[#90a1b9]">
                  <i class="fa-solid fa-flag"></i>
                </span>

                <span>
                  Priority
                </span>

              </label>

              <select
                id="task-priority"
                class="h-[50px] w-full rounded-[10px] border border-[#cbd7e7] bg-white px-[18px] text-[16px] text-[#30415c] outline-none focus:border-4 focus:border-[#6658ff]"

              >

                <option value="Low" ${(e==null?void 0:e.priority)==="Low"?"selected":""}>
                  Low
                </option>

                <option value="Medium" ${!e||e.priority==="Medium"?"selected":""}>
                  Medium
                </option>

                <option value="High" ${(e==null?void 0:e.priority)==="High"?"selected":""}>
                  High
                </option>

              </select>

            </div>

            <!-- DUE DATE -->

            <div>

              <label
                for="task-due-date"
                class="mb-[8px] flex items-center gap-[8px] text-[14px] font-medium text-[#314158]"
              >

                <span class="text-[14px] leading-none text-[#90a1b9]">
                  <i class="fa-regular fa-calendar"></i>
                </span>

                <span>
                  Due Date
                </span>

              </label>
              <div class="relative">

  <input
    id="task-due-date"
    type="date"
    value="${x((e==null?void 0:e.dueDate)??"")}"

    class="h-[50px] w-full rounded-[10px] border border-[#cbd7e7] bg-white px-[18px] pr-[50px] text-[16px] text-[#30415c] outline-none focus:border-4 focus:border-[#6658ff]"
  />

  <span
    class="pointer-events-none absolute right-[18px] top-1/2 -translate-y-1/2 text-[#90a1b9]"
  >
    <i class="fa-regular fa-calendar"></i>
  </span>

</div>

<p
  id="task-due-date-error"
  class="mt-[4px] hidden text-[15px] font-medium text-[#ef4444]"
>
  Due date cannot be in the past
</p>
            </div>

          </div>

          <!-- =================================================
               DESCRIPTION
          ================================================== -->

          <div class="mb-[2px]">

            <label
              for="task-description"
              class="mb-[8px] flex items-center gap-[9px] text-[14px] font-medium text-[#314158]"
            >

              <span class="flex flex-col gap-[3px] text-[#90a1b9]">

                <i class="fa-solid fa-align-left"></i>

              </span>

              <span>
                Description
              </span>

            </label>

            <textarea
              id="task-description"
              name="description"
              rows="4"
              maxlength="500"
              placeholder="Add more details about this task..."
              class="h-[95px] w-full resize-none rounded-[10px] border border-[#cbd7e7] bg-white px-[20px] py-[14px] text-[18px] leading-[27px] text-[#30415c] outline-none placeholder:text-[#91a5c1] focus:border-4 focus:border-[#6658ff]"
            >${x(a)}</textarea>

          </div>

          <!-- CHARACTER COUNTER -->

          <div
            id="description-counter"
            class="mb-[18px] text-right text-[14px] text-[#8ca1bf]"
          >
            ${a.length}/500
          </div>



          <div class="grid grid-cols-2 gap-[15px]">

            <button
              type="button"
              data-close-modal
              class="h-[52px] rounded-[10px] bg-[#eef3f9] text-[19px] font-medium text-[#34445e] transition hover:bg-[#e5ebf3]"
            >
              Cancel
            </button>

            <button
              type="submit"
              class="flex h-[52px] items-center justify-center gap-[9px] rounded-[10px] bg-[#5038f5] text-[19px] font-semibold text-white shadow-[0_4px_10px_rgba(80,56,245,0.20)] transition hover:bg-[#4630e8] active:scale-[0.99]"
            >

              ${g(t?"save":"plus")}

<span>
  ${t?"Save Changes":"Add Task"}
</span>

            </button>

          </div>

        </form>

      </div>

    </div>
  `}function v(){C.innerHTML=`
    <div class="flex min-h-screen flex-col bg-slate-50">

      <!-- Header -->

      <header class="h-16 shrink-0 bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 shadow-md">

        <div class="mx-auto flex h-full max-w-[1540px] items-center justify-between px-40">

          <div class="flex items-center gap-3 text-white">

            <i class="fa-solid fa-table-columns text-2xl"></i>

            <span class="text-xl font-bold tracking-tight">
              Kanban
            </span>

          </div>

          <button
            id="add-task-button"
            type="button"
            class="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white shadow-sm transition hover:bg-white/25 active:scale-95"
            aria-label="Add task"
          >
            <i class="fa-solid fa-plus"></i>
          </button>

        </div>

      </header>

      <!-- Main Content -->

     <main class="flex-1 p-6">

  <div class="mx-auto flex min-h-[calc(90vh-100px)] max-w-[1300px] flex-col gap-6  lg:flex-row">

    ${S.map(j).join("")}

  </div>

</main>

      <!-- Footer -->

      <footer class="flex h-[55px] shrink-0 items-center justify-center bg-[#17243a] px-5">

  <p class="text-[14px] font-medium text-[#90a1b9]">

    Made with

    <i class="fa-solid fa-heart mx-[5px] text-[14px] text-[#ff2056] heart-blink"></i>

    by Route Academy

  </p>

</footer>

    </div>
  `,_()}function D(e){e.key==="Escape"&&h()}function w(e){h(),document.body.insertAdjacentHTML("beforeend",O(e));const t=document.querySelector("#task-title");t==null||t.focus(),F()}function h(){const e=document.querySelector("#modal-backdrop");e&&(document.removeEventListener("keydown",D),e.remove())}function R(e){const t=document.querySelector("#task-success-message");t==null||t.remove();const o=document.createElement("div");o.id="task-success-message",o.className=`
    fixed
    right-[24px]
    top-[20px]
    z-[9999]
    flex
    h-[58px]
    min-w-[236px]
    items-center
    justify-center
    rounded-[10px]
    bg-[#12b981]
    px-6
    text-[17px]
    font-semibold
    text-white
    shadow-lg
    opacity-0
    transition-all
    duration-300
  `,o.textContent=e,document.body.appendChild(o),requestAnimationFrame(()=>{o.classList.remove("opacity-0")}),setTimeout(()=>{o.classList.add("opacity-0"),setTimeout(()=>{o.remove()},300)},3e3)}function F(){document.addEventListener("keydown",D),document.querySelectorAll("[data-close-modal]").forEach(l=>{l.addEventListener("click",()=>h())});const t=document.querySelector("#modal-backdrop");t==null||t.addEventListener("click",l=>{l.target===t&&h()});const o=document.querySelector("#task-title"),a=document.querySelector("#task-title-error");o==null||o.addEventListener("input",()=>{const l=o.value.trim().length;o.classList.remove("task-title-error","border-[3px]","border-[#ef4444]","focus:border-[#ef4444]"),o.classList.add("border-[#cbd7e7]","focus:border-[#6658ff]"),o.style.borderWidth="",o.style.borderColor="",a==null||a.classList.add("hidden"),l>=3});const s=document.querySelector("#task-description"),r=document.querySelector("#description-counter");s==null||s.addEventListener("input",()=>{r&&(r.textContent=`${s.value.length}/500`)});const d=document.querySelector("#task-due-date"),i=document.querySelector("#task-due-date-error");d==null||d.addEventListener("change",()=>{if(!d.value)return;const l=new Date(`${d.value}T00:00:00`),m=new Date;m.setHours(0,0,0,0),l>=m&&(d.classList.remove("border-[3px]","border-[#ef4444]","focus:border-[#ef4444]"),d.classList.add("border-[#cbd7e7]","focus:border-[#6658ff]"),i==null||i.classList.add("hidden"))});const n=document.querySelector("#task-form");n==null||n.addEventListener("submit",l=>{l.preventDefault(),N()})}function N(){const e=document.querySelector("#task-id"),t=document.querySelector("#task-title"),o=document.querySelector("#task-description"),a=document.querySelector("#task-priority"),s=document.querySelector("#task-due-date");if(!t||!o||!a||!s)return;const r=t.value.trim(),d=o.value.trim(),i=a.value,n=s.value,l=(e==null?void 0:e.value)??"",m=!!l,p=document.querySelector("#task-due-date-error");let T=!1;if(n){const f=new Date(`${n}T00:00:00`),b=new Date;b.setHours(0,0,0,0),f<b?(s.classList.remove("border-[#cbd7e7]","focus:border-[#6658ff]"),s.classList.add("border-[1px]","border-[#ef4444]","focus:border-[#ef4444]"),p==null||p.classList.remove("hidden"),T=!0):(s.classList.remove("border-[3px]","border-[#ef4444]","focus:border-[#ef4444]"),s.classList.add("border-[#cbd7e7]","focus:border-[#6658ff]"),p==null||p.classList.add("hidden"))}const c=document.querySelector("#task-title-error");if(r.length===0){t.classList.remove("border-[#cbd7e7]","border-[3px]","focus:border-[#6658ff]","focus:border-[#ef4444]"),t.classList.add("task-title-error"),c&&(c.textContent="Task title is required"),c==null||c.classList.remove("hidden");return}if(r.length<3){t.classList.remove("border-[#cbd7e7]","border-[3px]","focus:border-[#6658ff]","focus:border-[#ef4444]"),t.classList.add("task-title-error"),c&&(c.textContent="Title must be at least 3 characters"),c==null||c.classList.remove("hidden");return}if(t.classList.remove("border-[3px]","border-[#ef4444]","focus:border-[#ef4444]"),t.classList.add("border-[#cbd7e7]","focus:border-[#6658ff]"),c==null||c.classList.add("hidden"),T){s.focus();return}if(l){const f=u.findIndex(b=>b.id===l);f!==-1&&(u[f]={...u[f],title:r,description:d,priority:i,dueDate:n})}else{const f={id:A(),title:r,description:d,status:"todo",priority:i,dueDate:n,createdAt:Date.now()};u.push(f)}L(),h(),v(),R(m?"Task updated successfully!":"Task added successfully!")}function P(e){u=u.filter(t=>t.id!==e),L(),v()}function z(e){const t=u.find(o=>o.id===e);t&&w(t)}function $(e,t){const o=u.find(a=>a.id===e);o&&(o.status=t,L(),v())}function y(e,t){$(e,t)}function V(){document.querySelectorAll("[data-task-id]").forEach(o=>{o.addEventListener("dragstart",a=>{o.classList.add("dragging");const s=o.dataset.taskId;s&&a.dataTransfer&&(a.dataTransfer.effectAllowed="move",a.dataTransfer.setData("text/plain",s))}),o.addEventListener("dragend",()=>{o.classList.remove("dragging")})}),document.querySelectorAll(".kanban-column").forEach(o=>{o.addEventListener("dragover",a=>{a.preventDefault(),o.classList.add("drop-active"),a.dataTransfer&&(a.dataTransfer.dropEffect="move")}),o.addEventListener("dragleave",a=>{const s=a.relatedTarget;s&&o.contains(s)||o.classList.remove("drop-active")}),o.addEventListener("drop",a=>{var d;a.preventDefault(),o.classList.remove("drop-active");const s=(d=a.dataTransfer)==null?void 0:d.getData("text/plain"),r=o.dataset.status;s&&r&&$(s,r)})})}function _(){const e=document.querySelector("#add-task-button");e==null||e.addEventListener("click",()=>w()),document.querySelectorAll("[data-empty-add]").forEach(i=>{i.addEventListener("click",()=>w())}),document.querySelectorAll("[data-edit]").forEach(i=>{i.addEventListener("click",()=>{const n=i.dataset.edit;n&&z(n)})});const a=document.querySelectorAll("[data-delete]");document.querySelectorAll("[data-start]").forEach(i=>{i.addEventListener("click",()=>{const n=i.dataset.start;n&&y(n,"progress")})}),document.querySelectorAll("[data-complete]").forEach(i=>{i.addEventListener("click",()=>{const n=i.dataset.complete;n&&y(n,"completed")})}),document.querySelectorAll("[data-todo]").forEach(i=>{i.addEventListener("click",()=>{const n=i.dataset.todo;n&&y(n,"todo")})}),a.forEach(i=>{i.addEventListener("click",()=>{const n=i.dataset.delete;n&&P(n)})}),V()}v();
