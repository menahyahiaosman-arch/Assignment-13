(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const n of o)if(n.type==="childList")for(const a of n.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function r(o){const n={};return o.integrity&&(n.integrity=o.integrity),o.referrerPolicy&&(n.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?n.credentials="include":o.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function s(o){if(o.ep)return;o.ep=!0;const n=r(o);fetch(o.href,n)}})();const x="kanban_tasks",b=[{status:"todo",title:"To Do",icon:"clipboard",iconBg:"bg-slate-100",iconColor:"text-slate-500"},{status:"progress",title:"In Progress",icon:"progress",iconBg:"bg-amber-50",iconColor:"text-amber-500"},{status:"completed",title:"Completed",icon:"check",iconBg:"bg-emerald-50",iconColor:"text-emerald-500"}];let i=k();const g=document.querySelector("#app");if(!g)throw new Error("App element was not found.");const y=g;function k(){const t=localStorage.getItem(x);if(!t)return[];try{const e=JSON.parse(t);return Array.isArray(e)?e:[]}catch{return[]}}function h(){localStorage.setItem(x,JSON.stringify(i))}function w(){return`${Date.now()}-${Math.random().toString(36).substring(2,11)}`}function c(t){const e=document.createElement("div");return e.textContent=t,e.innerHTML}function E(t){return i.filter(e=>e.status===t)}function d(t){return{logo:`
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <rect x="3" y="4" width="18" height="16" rx="2"></rect>
        <path d="M12 4v16"></path>
      </svg>
    `,plus:`
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="3"
        stroke-linecap="round"
      >
        <path d="M12 5v14"></path>
        <path d="M5 12h14"></path>
      </svg>
    `,clipboard:`
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <rect x="5" y="4" width="14" height="17" rx="2"></rect>
        <path d="M9 4.5V3h6v1.5"></path>
        <path d="M9 10h6"></path>
        <path d="M9 14h6"></path>
        <path d="M9 18h3"></path>
      </svg>
    `,progress:`
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
      >
        <circle cx="12" cy="12" r="2"></circle>
        <circle cx="12" cy="5" r="1"></circle>
        <circle cx="18" cy="9" r="1"></circle>
        <circle cx="17" cy="16" r="1"></circle>
        <circle cx="7" cy="18" r="1"></circle>
        <circle cx="5" cy="11" r="1"></circle>
      </svg>
    `,check:`
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <circle cx="12" cy="12" r="9"></circle>
        <path d="m8 12 2.5 2.5L16 9"></path>
      </svg>
    `,folder:`
      <svg
        width="58"
        height="58"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h4l2 2H18.5A2.5 2.5 0 0 1 21 8.5v1H3v-3Z"></path>
        <path d="M3 9.5h18l-2 7.5a2.5 2.5 0 0 1-2.4 1.8H5.4A2.5 2.5 0 0 1 3 17V9.5Z"></path>
      </svg>
    `,edit:`
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M12 20h9"></path>
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"></path>
      </svg>
    `,trash:`
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M3 6h18"></path>
        <path d="M8 6V4h8v2"></path>
        <path d="M19 6l-1 15H6L5 6"></path>
        <path d="M10 11v6"></path>
        <path d="M14 11v6"></path>
      </svg>
    `,close:`
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
      >
        <path d="M6 6l12 12"></path>
        <path d="M18 6 6 18"></path>
      </svg>
    `}[t]}function T(t){return`
    <article
      class="task-card group mb-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
      draggable="true"
      data-task-id="${t.id}"
    >

      <div class="flex items-start justify-between gap-3">

        <div class="min-w-0 flex-1">

          <h3
            class="break-words text-sm font-semibold leading-5 text-slate-800"
          >
            ${c(t.title)}
          </h3>

          ${t.description?`
                <p
                  class="mt-2 break-words text-xs leading-5 text-slate-500"
                >
                  ${c(t.description)}
                </p>
              `:""}

        </div>

        <div
          class="flex shrink-0 gap-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        >

          <button
            type="button"
            data-edit="${t.id}"
            class="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-indigo-50 hover:text-indigo-600"
            aria-label="Edit task"
          >
            ${d("edit")}
          </button>

          <button
            type="button"
            data-delete="${t.id}"
            class="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-500"
            aria-label="Delete task"
          >
            ${d("trash")}
          </button>

        </div>

      </div>

    </article>
  `}function $(){return`
    <div
      class="flex min-h-[390px] flex-col items-center justify-center text-center"
    >

      <div class="text-slate-300">
        ${d("folder")}
      </div>

      <p class="mt-4 text-base font-medium text-slate-400">
        No tasks yet
      </p>

      <button
        type="button"
        data-empty-add
        class="mt-1 text-sm text-slate-400 transition hover:text-indigo-500"
      >
        Click + to add one
      </button>

    </div>
  `}function L(t){const e=E(t.status);return`
    <section
      class="kanban-column flex min-h-[590px] flex-1 flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      data-status="${t.status}"
    >

      <!-- Column Header -->

      <div class="flex items-center gap-4">

        <div
          class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${t.iconBg} ${t.iconColor}"
        >
          ${d(t.icon)}
        </div>

        <div>

          <h2 class="text-xl font-semibold text-slate-800">
            ${t.title}
          </h2>

          <p class="text-sm text-slate-400">
            ${e.length}
            ${e.length===1?"task":"tasks"}
          </p>

        </div>

      </div>

      <!-- Tasks -->

      <div
        class="mt-6 flex-1"
        data-task-list
      >

        ${e.length>0?e.map(T).join(""):$()}

      </div>

    </section>
  `}function M(t){const e=!!t,r=(t==null?void 0:t.title)??"",s=(t==null?void 0:t.description)??"",o=(t==null?void 0:t.status)??"todo";return`
    <div
      id="modal-backdrop"
      class="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4 backdrop-blur-sm"
    >

      <div
        class="modal-box w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >

        <!-- Modal Header -->

        <div class="flex items-start justify-between gap-4">

          <div>

            <h2
              id="modal-title"
              class="text-xl font-bold text-slate-800"
            >
              ${e?"Edit Task":"Add New Task"}
            </h2>

            <p class="mt-1 text-sm text-slate-400">
              ${e?"Update your task details.":"Create a new task for your board."}
            </p>

          </div>

          <button
            type="button"
            data-close-modal
            class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close modal"
          >
            ${d("close")}
          </button>

        </div>

        <!-- Form -->

        <form
          id="task-form"
          class="mt-6 space-y-5"
        >

          <input
            type="hidden"
            id="task-id"
            value="${c((t==null?void 0:t.id)??"")}"
          />

          <!-- Title -->

          <div>

            <label
              for="task-title"
              class="mb-2 block text-sm font-semibold text-slate-700"
            >
              Task Title
            </label>

            <input
              id="task-title"
              name="title"
              type="text"
              required
              maxlength="100"
              autocomplete="off"
              value="${c(r)}"
              placeholder="Enter task title"
              class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
            />

          </div>

          <!-- Description -->

          <div>

            <label
              for="task-description"
              class="mb-2 block text-sm font-semibold text-slate-700"
            >
              Description
            </label>

            <textarea
              id="task-description"
              name="description"
              rows="4"
              maxlength="300"
              placeholder="Enter task description"
              class="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
            >${c(s)}</textarea>

          </div>

          <!-- Status -->

          <div>

            <label
              for="task-status"
              class="mb-2 block text-sm font-semibold text-slate-700"
            >
              Status
            </label>

            <select
              id="task-status"
              class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
            >

              <option
                value="todo"
                ${o==="todo"?"selected":""}
              >
                To Do
              </option>

              <option
                value="progress"
                ${o==="progress"?"selected":""}
              >
                In Progress
              </option>

              <option
                value="completed"
                ${o==="completed"?"selected":""}
              >
                Completed
              </option>

            </select>

          </div>

          <!-- Buttons -->

          <div class="flex gap-3 pt-2">

            <button
              type="button"
              data-close-modal
              class="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              class="flex-1 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:from-indigo-700 hover:to-purple-700 active:scale-[0.98]"
            >
              ${e?"Save Changes":"Add Task"}
            </button>

          </div>

        </form>

      </div>

    </div>
  `}function p(){y.innerHTML=`

    <div class="min-h-screen bg-slate-50">

      <!-- =================================================
           HEADER
      ================================================== -->

      <header
        class="h-[76px] bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 shadow-lg"
      >

        <div
          class="mx-auto flex h-full max-w-[1540px] items-center justify-between px-5 sm:px-8 lg:px-10"
        >

          <!-- Logo -->

          <div class="flex items-center gap-3 text-white">

            <div
              class="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15"
            >
              ${d("logo")}
            </div>

            <span
              class="text-2xl font-bold tracking-tight"
            >
              Kanban
            </span>

          </div>

          <!-- Add Button -->

          <button
            id="add-task-button"
            type="button"
            class="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-white shadow-sm transition hover:bg-white/25 active:scale-95"
            aria-label="Add task"
          >
            ${d("plus")}
          </button>

        </div>

      </header>

      <!-- =================================================
           BOARD
      ================================================== -->

      <main
        class="mx-auto max-w-[1540px] px-5 py-9 sm:px-8 lg:px-10"
      >

        <div
          class="flex flex-col gap-6 lg:flex-row"
        >

          ${b.map(L).join("")}

        </div>

      </main>

      <!-- =================================================
           FOOTER
      ================================================== -->

      <footer
        class="flex min-h-[72px] items-center justify-center bg-slate-900 px-5"
      >

        <p
          class="text-sm font-medium text-slate-400"
        >
          Made with
          <span class="mx-1 text-base text-pink-500">
            ♥
          </span>
          by Route Academy
        </p>

      </footer>

    </div>
  `,I()}function f(t){u(),document.body.insertAdjacentHTML("beforeend",M(t));const e=document.querySelector("#task-title");e==null||e.focus(),S()}function u(){const t=document.querySelector("#modal-backdrop");t==null||t.remove()}function S(){document.querySelectorAll("[data-close-modal]").forEach(s=>{s.addEventListener("click",()=>{u()})});const e=document.querySelector("#modal-backdrop");e==null||e.addEventListener("click",s=>{s.target===e&&u()});const r=document.querySelector("#task-form");r==null||r.addEventListener("submit",s=>{s.preventDefault(),B()}),document.addEventListener("keydown",A,{once:!0})}function A(t){t.key==="Escape"&&u()}function B(){const t=document.querySelector("#task-id"),e=document.querySelector("#task-title"),r=document.querySelector("#task-description"),s=document.querySelector("#task-status");if(!e||!r||!s)return;const o=e.value.trim(),n=r.value.trim(),a=s.value,m=(t==null?void 0:t.value)??"";if(!o){e.focus();return}if(m){const l=i.findIndex(v=>v.id===m);l!==-1&&(i[l]={...i[l],title:o,description:n,status:a})}else{const l={id:w(),title:o,description:n,status:a,createdAt:Date.now()};i.push(l)}h(),u(),p()}function C(t){const e=i.find(s=>s.id===t);!e||!window.confirm(`Are you sure you want to delete "${e.title}"?`)||(i=i.filter(s=>s.id!==t),h(),p())}function j(t){const e=i.find(r=>r.id===t);e&&f(e)}function q(t,e){const r=i.find(s=>s.id===t);r&&(r.status=e,h(),p())}function D(){document.querySelectorAll("[data-task-id]").forEach(r=>{r.addEventListener("dragstart",s=>{r.classList.add("dragging");const o=r.dataset.taskId;o&&s.dataTransfer&&(s.dataTransfer.effectAllowed="move",s.dataTransfer.setData("text/plain",o))}),r.addEventListener("dragend",()=>{r.classList.remove("dragging")})}),document.querySelectorAll(".kanban-column").forEach(r=>{r.addEventListener("dragover",s=>{s.preventDefault(),r.classList.add("drop-active"),s.dataTransfer&&(s.dataTransfer.dropEffect="move")}),r.addEventListener("dragleave",s=>{const o=s.relatedTarget;o&&r.contains(o)||r.classList.remove("drop-active")}),r.addEventListener("drop",s=>{var a;s.preventDefault(),r.classList.remove("drop-active");const o=(a=s.dataTransfer)==null?void 0:a.getData("text/plain"),n=r.dataset.status;o&&n&&q(o,n)})})}function I(){const t=document.querySelector("#add-task-button");t==null||t.addEventListener("click",()=>{f()}),document.querySelectorAll("[data-empty-add]").forEach(o=>{o.addEventListener("click",()=>{f()})}),document.querySelectorAll("[data-edit]").forEach(o=>{o.addEventListener("click",()=>{const n=o.dataset.edit;n&&j(n)})}),document.querySelectorAll("[data-delete]").forEach(o=>{o.addEventListener("click",()=>{const n=o.dataset.delete;n&&C(n)})}),D()}p();
