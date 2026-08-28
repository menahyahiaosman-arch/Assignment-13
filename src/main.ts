import "./style.css";

type TaskStatus = "todo" | "progress" | "completed";

interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: "Low" | "Medium" | "High";
  dueDate: string;
  createdAt: number;
}


interface Column {
  status: TaskStatus;
  title: string;
  icon: "clipboard" | "progress" | "check";
  iconBg: string;
  iconColor: string;
}



const STORAGE_KEY = "kanban_tasks";

const columns: Column[] = [
  {
    status: "todo",
    title: "To Do",
    icon: "clipboard",
    iconBg: "bg-slate-100",
    iconColor: "text-slate-500",
  },
  {
    status: "progress",
    title: "In Progress",
    icon: "progress",
    iconBg: "bg-amber-50",
    iconColor: "text-amber-500",
  },
  {
    status: "completed",
    title: "Completed",
    icon: "check",
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-500",
  },
];



let tasks: Task[] = loadTasks();



const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
  throw new Error("App element was not found.");
}

const appElement = app;



function loadTasks(): Task[] {
  const savedTasks = localStorage.getItem(STORAGE_KEY);

  if (!savedTasks) {
    return [];
  }

  try {
    const parsedTasks: unknown = JSON.parse(savedTasks);

    if (!Array.isArray(parsedTasks)) {
      return [];
    }

    return parsedTasks as Task[];
  } catch {
    return [];
  }
}

function saveTasks(): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}



function createId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
}

function escapeHtml(value: string): string {
  const div = document.createElement("div");
  div.textContent = value;
  return div.innerHTML;
}

function getColumnTasks(status: TaskStatus): Task[] {
  return tasks.filter((task) => task.status === status);
}
function getTimeAgo(createdAt: number): string {
  const seconds = Math.floor(
    (Date.now() - createdAt) / 1000,
  );

  if (seconds < 60) {
    return "just now";
  }

  const minutes = Math.floor(seconds / 60);

  if (minutes < 60) {
    return `${minutes}m ago`;
  }

  const hours = Math.floor(minutes / 60);

  if (hours < 24) {
    return `${hours}h ago`;
  }

  const days = Math.floor(hours / 24);

  return `${days}d ago`;
}



function renderIcon(
  type:
    | "logo"
    | "plus"
    | "clipboard"
    | "progress"
    | "check"
    | "folder"
    | "edit"
    | "trash"
    | "save"
    | "close",
): string {
  const icons: Record<string, string> = {
    logo: `
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="4" width="18" height="16" rx="2"></rect>
        <path d="M12 4v16"></path>
      </svg>
    `,

    plus: `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">
        <path d="M12 5v14"></path>
        <path d="M5 12h14"></path>
      </svg>
    `,
    save: `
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
`,

   clipboard: `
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
`,

   progress: `
  <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 512 512"><title xmlns="">spinner</title><path fill="currentColor" d="M304 48a48 48 0 1 0-96 0a48 48 0 1 0 96 0m0 416a48 48 0 1 0-96 0a48 48 0 1 0 96 0M48 304a48 48 0 1 0 0-96a48 48 0 1 0 0 96m464-48a48 48 0 1 0-96 0a48 48 0 1 0 96 0M142.9 437A48 48 0 1 0 75 369.1a48 48 0 1 0 67.9 67.9m0-294.2A48 48 0 1 0 75 75a48 48 0 1 0 67.9 67.9zM369.1 437a48 48 0 1 0 67.9-67.9a48 48 0 1 0-67.9 67.9"/></svg>
`,

    check: `
      <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 512 512"><title xmlns="">circle-check</title><path fill="currentColor" d="M256 512a256 256 0 1 0 0-512a256 256 0 1 0 0 512m113-303L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"/></svg>
    `,

    folder: `
      <svg width="58" height="58" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h4l2 2H18.5A2.5 2.5 0 0 1 21 8.5v1H3v-3Z"></path>
        <path d="M3 9.5h18l-2 7.5a2.5 2.5 0 0 1-2.4 1.8H5.4A2.5 2.5 0 0 1 3 17V9.5Z"></path>
      </svg>
    `,

    edit: `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 20h9"></path>
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"></path>
      </svg>
    `,

    trash: `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 6h18"></path>
        <path d="M8 6V4h8v2"></path>
        <path d="M19 6l-1 15H6L5 6"></path>
        <path d="M10 11v6"></path>
        <path d="M14 11v6"></path>
      </svg>
    `,

    close: `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
        <path d="M6 6l12 12"></path>
        <path d="M18 6 6 18"></path>
      </svg>
    `,
  };

  return icons[type];
}



function renderTask(task: Task): string {
  const priorityClass =
    task.priority === "High"
      ? "bg-[#fff0f0] text-[#ef4444]"
      : task.priority === "Medium"
        ? "bg-[#fff4df] text-[#d97706]"
        : "bg-[#edf5ff] text-[#3b82f6]";

  const priorityDot =
    task.priority === "High"
      ? "bg-[#ef4444]"
      : task.priority === "Medium"
        ? "bg-[#f59e0b]"
        : "bg-[#3b82f6]";

  const taskNumber =
    Math.max(
      1,
      tasks.findIndex((item) => item.id === task.id) + 1,
    )
      .toString()
      .padStart(3, "0");

  const timeAgo = getTimeAgo(task.createdAt);



  let formattedDueDate = "";

  if (task.dueDate) {
    const date = new Date(`${task.dueDate}T00:00:00`);

    formattedDueDate = date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  }



  let actionButtons = "";

  if (task.status === "todo") {
    actionButtons = `
      <button
        type="button"
        data-start="${task.id}"
        class="flex h-[40px] items-center gap-2 rounded-[10px] bg-[#fff1c7] px-[14px] text-[14px] font-semibold text-[#c76500] transition hover:bg-[#ffe9aa]"
      >
        <i class="fa-solid fa-play text-[12px]"></i>
        Start
      </button>

      <button
        type="button"
        data-complete="${task.id}"
        class="flex h-[40px] items-center gap-2 rounded-[10px] bg-[#c9f7df] px-[14px] text-[14px] font-semibold text-[#087f5b] transition hover:bg-[#b5f1d1]"
      >
        <i class="fa-solid fa-check text-[12px]"></i>
        Complete
      </button>
    `;
  }

  if (task.status === "progress") {
    actionButtons = `
      <button
        type="button"
        data-todo="${task.id}"
        class="flex h-[40px] items-center gap-2 rounded-[10px] bg-[#eef3f9] px-[14px] text-[14px] font-semibold text-[#526681] transition hover:bg-[#e2e9f2]"
      >
        <i class="fa-solid fa-arrow-rotate-left text-[12px]"></i>
        To Do
      </button>

      <button
        type="button"
        data-complete="${task.id}"
        class="flex h-[40px] items-center gap-2 rounded-[10px] bg-[#c9f7df] px-[14px] text-[14px] font-semibold text-[#087f5b] transition hover:bg-[#b5f1d1]"
      >
        <i class="fa-solid fa-check text-[12px]"></i>
        Complete
      </button>
    `;
  }

  if (task.status === "completed") {
    actionButtons = `
      <button
        type="button"
        data-todo="${task.id}"
        class="flex h-[40px] items-center gap-2 rounded-[10px] bg-[#eef3f9] px-[14px] text-[14px] font-semibold text-[#526681] transition hover:bg-[#e2e9f2]"
      >
        <i class="fa-solid fa-arrow-rotate-left text-[12px]"></i>
        To Do
      </button>

      <button
        type="button"
        data-start="${task.id}"
        class="flex h-[40px] items-center gap-2 rounded-[10px] bg-[#fff1c7] px-[14px] text-[14px] font-semibold text-[#c76500] transition hover:bg-[#ffe9aa]"
      >
        <i class="fa-solid fa-play text-[12px]"></i>
        Start
      </button>
    `;
  }


const columnTasks = getColumnTasks(task.status);

const taskIndexInColumn = columnTasks.findIndex(
  (item) => item.id === task.id,
);

const isLastTaskInColumn =
  taskIndexInColumn === columnTasks.length - 1;

const dueDateBorderClass = task.dueDate
  ? isLastTaskInColumn
    ? "border-t-[3px] border-r-[3px] border-t-[#FFE2E2] border-r-[#FFE2E2]"
    : "border-t-[3px] border-r-[3px] border-b-[3px] border-t-[#FFE2E2] border-r-[#FFE2E2] border-b-[#FFE2E2]"
  : "";

return `
    <article
      class="task-card group relative mx-[10px] mb-3 rounded-[10px] border border-[#e7ebf1] ${dueDateBorderClass} bg-white px-[13px] pb-[10px] pt-[14px] shadow-sm"



      <!-- Edit / Delete -->

      <div
        class="absolute right-4 top-4 flex gap-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      >

        <button
          type="button"
          data-edit="${task.id}"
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
          data-delete="${task.id}"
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
        <span>#${taskNumber}</span>
      </div>

      <!-- Title -->

      <h3
        class="mt-[10px] break-words text-[15px] font-semibold leading-[22px] text-[#17233c]"
      >
        ${escapeHtml(task.title)}
      </h3>

      <!-- Description -->

      ${
        task.description
          ? `
            <p
              class="mt-[10px] break-words text-[15px] leading-[22px] text-[#526681]"
            >
              ${escapeHtml(task.description)}
            </p>
          `
          : ""
      }

<!-- Priority -->

<div class="mt-[15px] flex items-center gap-[10px]">

  <span
    class="inline-flex h-[25px] items-center gap-[6px] rounded-full px-[9px] text-[11px] font-semibold uppercase ${priorityClass}"
  >
    <span class="h-[7px] w-[7px] rounded-full ${priorityDot}"></span>

    ${
      task.priority === "High"
        ? "HIGH PRIORITY"
        : task.priority === "Medium"
          ? "MEDIUM"
          : "LOW"
    }
  </span>

  ${
  task.dueDate
    ? `
      <span 
        class="inline-flex h-[25px] items-center gap-[6px] rounded-full bg-[#ffe0e0] px-[9px] text-[12px] font-semibold uppercase text-[#ef4444]"
      >
        <i class="fa-solid fa-triangle-exclamation text-[12px]"></i> 
        OVERDUE
      </span>
    `
    : ""
}

</div>

      <!-- Due Date + Time -->

      <div class="mt-[15px] flex items-center gap-[8px] text-[14px]">

        ${
          task.dueDate
            ? `
 <div 
  class="flex items-center gap-[7px] text-[#ef4444]"
> 
  <i class="fa-regular fa-calendar"></i> 
  <span>${formattedDueDate}</span> 
</div>

              <span class="text-[#cbd5e1]">|</span>
            `
            : ""
        }

        <div class="flex items-center gap-[7px] text-[#91a5c1]">
          <i class="fa-regular fa-clock"></i>
          <span>${timeAgo}</span>
        </div>

      </div>

      <!-- Divider -->

      <div class="my-[10px] border-t border-[#edf1f6]"></div>

      <!-- Buttons -->

      <div class="flex gap-[10px]">
        ${actionButtons}
      </div>

    </article>
  `;
}



function renderEmptyState(): string {
  return `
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
  `;
}



function renderColumn(column: Column): string {
  const columnTasks = getColumnTasks(column.status);

  return `
    <section
  class="kanban-column flex  flex-1 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
  data-status="${column.status}"
>


      <div class="flex shrink-0 items-center gap-3">

        <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${column.iconBg} ${column.iconColor}">
          ${renderIcon(column.icon)}
        </div>

        <div>

          <h2 class="text-lg font-semibold text-slate-800">
            ${column.title}
          </h2>

          <p class="text-xs text-slate-400">
            ${columnTasks.length}
            ${columnTasks.length === 1 ? "task" : "tasks"}
          </p>

        </div>

      </div>

    <div
  class="mt-4 flex-1 pr-1"
  data-task-list
>
  ${
    columnTasks.length > 0
      ? columnTasks.map(renderTask).join("")
      : renderEmptyState()
  }
</div>

    </section>
  `;
}



function renderModal(task?: Task): string {
  const isEditing = Boolean(task);

  const title = task?.title ?? "";
  const description = task?.description ?? "";
  const status = task?.status ?? "todo";

  return `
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
            ${isEditing ? "Edit Task" : "Create New Task"}
          </h2>

          <button
            type="button"
            data-close-modal
            class="flex h-[35px] w-[35px] items-center justify-center rounded-full text-[#8da1bd] transition hover:bg-[#f1f4f8] hover:text-[#526681]"
            aria-label="Close modal"
          >
            ${renderIcon("close")}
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
            value="${escapeHtml(task?.id ?? "")}"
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
  value="${escapeHtml(title)}"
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

                <option value="Low" ${task?.priority === "Low" ? "selected" : ""}>
                  Low
                </option>

                <option value="Medium" ${!task || task.priority === "Medium" ? "selected" : ""}>
                  Medium
                </option>

                <option value="High" ${task?.priority === "High" ? "selected" : ""}>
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
    value="${escapeHtml(task?.dueDate ?? "")}"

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
            >${escapeHtml(description)}</textarea>

          </div>

          <!-- CHARACTER COUNTER -->

          <div
            id="description-counter"
            class="mb-[18px] text-right text-[14px] text-[#8ca1bf]"
          >
            ${description.length}/500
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

              ${isEditing ? renderIcon("save") : renderIcon("plus")}

<span>
  ${isEditing ? "Save Changes" : "Add Task"}
</span>

            </button>

          </div>

        </form>

      </div>

    </div>
  `;
}



function render(): void {
  appElement.innerHTML = `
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

    ${columns.map(renderColumn).join("")}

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
  `;

  attachEvents();
}


function handleEscapeKey(event: KeyboardEvent): void {
  if (event.key === "Escape") {
    closeModal();
  }
}

function openModal(task?: Task): void {
  closeModal();

  document.body.insertAdjacentHTML(
    "beforeend",
    renderModal(task),
  );

  const titleInput =
    document.querySelector<HTMLInputElement>(
      "#task-title",
    );

  titleInput?.focus();

  attachModalEvents();
}

function closeModal(): void {
  const modal =
    document.querySelector<HTMLElement>(
      "#modal-backdrop",
    );

  if (modal) {
    document.removeEventListener(
      "keydown",
      handleEscapeKey,
    );

    modal.remove();
  }
}


function showSuccessMessage(message: string): void {
  const oldToast =
    document.querySelector<HTMLElement>(
      "#task-success-message",
    );

  oldToast?.remove();

  const toast = document.createElement("div");

  toast.id = "task-success-message";

  toast.className = `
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
  `;

  toast.textContent = message;

  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.remove("opacity-0");
  });

  setTimeout(() => {
    toast.classList.add("opacity-0");

    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

function attachModalEvents(): void {
  document.addEventListener(
    "keydown",
    handleEscapeKey,
  );

  const closeButtons =
    document.querySelectorAll<HTMLElement>(
      "[data-close-modal]",
    );

  closeButtons.forEach((button) => {
    button.addEventListener(
      "click",
      () => closeModal(),
    );
  });

  const backdrop =
    document.querySelector<HTMLElement>(
      "#modal-backdrop",
    );

  backdrop?.addEventListener(
    "click",
    (event) => {
      if (event.target === backdrop) {
        closeModal();
      }
    },
  );
  
  const titleInput =
  document.querySelector<HTMLInputElement>(
    "#task-title",
  );

const titleError =
  document.querySelector<HTMLElement>(
    "#task-title-error",
  );

titleInput?.addEventListener("input", () => {
  const titleLength =
    titleInput.value.trim().length;


  titleInput.classList.remove(
    "task-title-error",
    "border-[3px]",
    "border-[#ef4444]",
    "focus:border-[#ef4444]",
  );

  titleInput.classList.add(
    "border-[#cbd7e7]",
    "focus:border-[#6658ff]",
  );

  titleInput.style.borderWidth = "";
  titleInput.style.borderColor = "";

  // إخفاء رسالة الخطأ
  titleError?.classList.add("hidden");

  // لو 3 حروف أو أكثر → طبيعي
  if (titleLength >= 3) {
    return;
  }
});
  const descriptionInput =
  document.querySelector<HTMLTextAreaElement>(
    "#task-description",
  );

const descriptionCounter =
  document.querySelector<HTMLElement>(
    "#description-counter",
  );

descriptionInput?.addEventListener("input", () => {
  if (descriptionCounter) {
    descriptionCounter.textContent =
      `${descriptionInput.value.length}/500`;
  }
});


const dueDateInput =
  document.querySelector<HTMLInputElement>(
    "#task-due-date",
  );

const dueDateError =
  document.querySelector<HTMLElement>(
    "#task-due-date-error",
  );

dueDateInput?.addEventListener("change", () => {
  if (!dueDateInput.value) {
    return;
  }

  const selectedDate =
    new Date(`${dueDateInput.value}T00:00:00`);

  const today = new Date();

  today.setHours(0, 0, 0, 0);

  if (selectedDate >= today) {
    dueDateInput.classList.remove(
      "border-[3px]",
      "border-[#ef4444]",
      "focus:border-[#ef4444]",
    );

    dueDateInput.classList.add(
      "border-[#cbd7e7]",
      "focus:border-[#6658ff]",
    );

    dueDateError?.classList.add("hidden");
  }
});

  const form =
    document.querySelector<HTMLFormElement>(
      "#task-form",
    );

  form?.addEventListener(
    "submit",
    (event) => {
      event.preventDefault();
      handleTaskSubmit();
    },
  );
}



function handleTaskSubmit(): void {
  const idInput =
    document.querySelector<HTMLInputElement>(
      "#task-id",
    );

  const titleInput =
    document.querySelector<HTMLInputElement>(
      "#task-title",
    );

  const descriptionInput =
    document.querySelector<HTMLTextAreaElement>(
      "#task-description",
    );

  const priorityInput =
    document.querySelector<HTMLSelectElement>(
      "#task-priority",
    );

  const dueDateInput =
    document.querySelector<HTMLInputElement>(
      "#task-due-date",
    );

  if (
    !titleInput ||
    !descriptionInput ||
    !priorityInput ||
    !dueDateInput
  ) {
    return;
  }

  const title = titleInput.value.trim();

  const description =
    descriptionInput.value.trim();

  const priority =
    priorityInput.value as Task["priority"];

  const dueDate =
    dueDateInput.value;

  const id =
    idInput?.value ?? "";
  const isUpdating = Boolean(id);
  const dueDateError =
  document.querySelector<HTMLElement>(
    "#task-due-date-error",
  );

let hasDueDateError = false;

if (dueDate) {
  const selectedDate =
    new Date(`${dueDate}T00:00:00`);

  const today = new Date();

  today.setHours(0, 0, 0, 0);

  if (selectedDate < today) {
    dueDateInput.classList.remove(
      "border-[#cbd7e7]",
      "focus:border-[#6658ff]",
    );

    dueDateInput.classList.add(
      "border-[1px]",
      "border-[#ef4444]",
      "focus:border-[#ef4444]",
    );

    dueDateError?.classList.remove("hidden");

    hasDueDateError = true;
  } else {
    dueDateInput.classList.remove(
      "border-[3px]",
      "border-[#ef4444]",
      "focus:border-[#ef4444]",
    );

    dueDateInput.classList.add(
      "border-[#cbd7e7]",
      "focus:border-[#6658ff]",
    );

    dueDateError?.classList.add("hidden");
  }
}
  
const titleError =
  document.querySelector<HTMLElement>(
    "#task-title-error",
  );

if (title.length === 0) {
  titleInput.classList.remove(
    "border-[#cbd7e7]",
    "border-[3px]",
    "focus:border-[#6658ff]",
    "focus:border-[#ef4444]",
  );

  titleInput.classList.add(
    "task-title-error",
  );

  if (titleError) {
    titleError.textContent =
      "Task title is required";
  }

  titleError?.classList.remove("hidden");

  return;
}

if (title.length < 3) {
  titleInput.classList.remove(
    "border-[#cbd7e7]",
    "border-[3px]",
    "focus:border-[#6658ff]",
    "focus:border-[#ef4444]",
  );

  titleInput.classList.add(
    "task-title-error",
  );

  if (titleError) {
    titleError.textContent =
      "Title must be at least 3 characters";
  }

  titleError?.classList.remove("hidden");

  return;
}

titleInput.classList.remove(
  "border-[3px]",
  "border-[#ef4444]",
  "focus:border-[#ef4444]",
);

titleInput.classList.add(
  "border-[#cbd7e7]",
  "focus:border-[#6658ff]",
);

titleError?.classList.add("hidden");


  if (hasDueDateError) {
  dueDateInput.focus();
  return;
}
  if (id) {
    const taskIndex =
      tasks.findIndex(
        (task) => task.id === id,
      );

    if (taskIndex !== -1) {
      tasks[taskIndex] = {
        ...tasks[taskIndex],
        title,
        description,
        priority,
        dueDate,
      };
    }
  } else {
    const newTask: Task = {
      id: createId(),
      title,
      description,
      status: "todo",
      priority,
      dueDate,
      createdAt: Date.now(),
    };

    tasks.push(newTask);
  }

saveTasks();

closeModal();

render();

showSuccessMessage(
  isUpdating
    ? "Task updated successfully!"
    : "Task added successfully!",
);
}


function deleteTask(id: string): void {
  tasks = tasks.filter((item) => item.id !== id);

  saveTasks();

  render();
}

function editTask(id: string): void {
  const task =
    tasks.find(
      (item) => item.id === id,
    );

  if (!task) return;

  openModal(task);
}

function changeTaskStatus(
  id: string,
  status: TaskStatus,
): void {
  const task =
    tasks.find(
      (item) => item.id === id,
    );

  if (!task) return;

  task.status = status;

  saveTasks();

  render();
}
function moveTask(
  id: string,
  status: TaskStatus,
): void {
  changeTaskStatus(id, status);
}



function attachDragAndDrop(): void {
  const taskElements =
    document.querySelectorAll<HTMLElement>(
      "[data-task-id]",
    );

  taskElements.forEach(
    (taskElement) => {

      taskElement.addEventListener(
        "dragstart",
        (event: DragEvent) => {

          taskElement.classList.add(
            "dragging",
          );

          const taskId =
            taskElement.dataset.taskId;

          if (
            taskId &&
            event.dataTransfer
          ) {

            event.dataTransfer.effectAllowed =
              "move";

            event.dataTransfer.setData(
              "text/plain",
              taskId,
            );

          }

        },
      );

      taskElement.addEventListener(
        "dragend",
        () => {

          taskElement.classList.remove(
            "dragging",
          );

        },
      );

    },
  );

  const columnElements =
    document.querySelectorAll<HTMLElement>(
      ".kanban-column",
    );

  columnElements.forEach(
    (column) => {

      column.addEventListener(
        "dragover",
        (event: DragEvent) => {

          event.preventDefault();

          column.classList.add(
            "drop-active",
          );

          if (event.dataTransfer) {
            event.dataTransfer.dropEffect =
              "move";
          }

        },
      );

      column.addEventListener(
        "dragleave",
        (event: DragEvent) => {

          const relatedTarget =
            event.relatedTarget as
              | Node
              | null;

          if (
            relatedTarget &&
            column.contains(
              relatedTarget,
            )
          ) {
            return;
          }

          column.classList.remove(
            "drop-active",
          );

        },
      );

      column.addEventListener(
        "drop",
        (event: DragEvent) => {

          event.preventDefault();

          column.classList.remove(
            "drop-active",
          );

          const taskId =
            event.dataTransfer?.getData(
              "text/plain",
            );

          const status =
            column.dataset.status as TaskStatus;

          if (
            taskId &&
            status
          ) {
            changeTaskStatus(
              taskId,
              status,
            );
          }

        },
      );

    },
  );
}



function attachEvents(): void {
  const addButton =
    document.querySelector<HTMLButtonElement>(
      "#add-task-button",
    );

  addButton?.addEventListener(
    "click",
    () => openModal(),
  );

  const emptyAddButtons =
    document.querySelectorAll<HTMLElement>(
      "[data-empty-add]",
    );

  emptyAddButtons.forEach(
    (button) => {

      button.addEventListener(
        "click",
        () => openModal(),
      );

    },
  );

  const editButtons =
    document.querySelectorAll<HTMLElement>(
      "[data-edit]",
    );

  editButtons.forEach(
    (button) => {

      button.addEventListener(
        "click",
        () => {

          const id =
            button.dataset.edit;

          if (id) {
            editTask(id);
          }

        },
      );

    },
  );

  const deleteButtons =
    document.querySelectorAll<HTMLElement>(
      "[data-delete]",
    );
  const startButtons =
  document.querySelectorAll<HTMLElement>(
    "[data-start]",
  );

startButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const id = button.dataset.start;

    if (id) {
      moveTask(id, "progress");
    }
  });
});


const completeButtons =
  document.querySelectorAll<HTMLElement>(
    "[data-complete]",
  );

completeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const id = button.dataset.complete;

    if (id) {
      moveTask(id, "completed");
    }
  });
});


const todoButtons =
  document.querySelectorAll<HTMLElement>(
    "[data-todo]",
  );

todoButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const id = button.dataset.todo;

    if (id) {
      moveTask(id, "todo");
    }
  });
});


  deleteButtons.forEach(
    (button) => {

      button.addEventListener(
        "click",
        () => {

          const id =
            button.dataset.delete;

          if (id) {
            deleteTask(id);
          }

        },
      );

    },
  );


  attachDragAndDrop();
}

render();

