// Todo 데이터를 저장할 배열 (로컬스토리지에서 불러오기)
let todos = loadTodos();

// 현재 선택된 필터 상태 ('all' | 'active' | 'completed')
let currentFilter = 'all';

// 현재 선택된 날짜 (오늘로 초기화)
let selectedDate = new Date();

// 오늘 날짜 문자열 (비교용, 변하지 않음)
const todayStr = formatDate(new Date());

// DOM 요소 가져오기
const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const warningMsg = document.getElementById('warning-msg');
const todoList = document.getElementById('todo-list');
const filterBtns = document.querySelectorAll('.filter-btn');
const weekView = document.getElementById('week-view');
const weekLabel = document.getElementById('week-label');
const prevWeekBtn = document.getElementById('prev-week');
const nextWeekBtn = document.getElementById('next-week');
const emptyMsg = document.getElementById('empty-msg');

// --- 로컬스토리지에서 Todo 불러오기 ---
function loadTodos() {
  const data = localStorage.getItem('todos');
  return data ? JSON.parse(data) : [];
}

// --- 로컬스토리지에 Todo 저장하기 ---
function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

// --- 날짜를 'YYYY-MM-DD' 문자열로 변환 ---
function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// --- 선택된 날짜가 속한 주의 월요일 구하기 ---
function getMonday(date) {
  const d = new Date(date);
  const day = d.getDay();
  // 일요일(0)이면 6을 빼고, 나머지는 (day - 1)을 뺌
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  return d;
}

// --- 해당 날짜의 Todo 개수 구하기 ---
function getTodoCount(dateStr) {
  return todos.filter((t) => t.date === dateStr).length;
}

// --- 주간 뷰 렌더링 ---
function renderWeekView() {
  weekView.innerHTML = '';

  const monday = getMonday(selectedDate);
  const dayNames = ['월', '화', '수', '목', '금', '토', '일'];

  // 주간 라벨 표시 (예: 5월 26일 ~ 6월 1일)
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  weekLabel.textContent =
    `${monday.getMonth() + 1}월 ${monday.getDate()}일 ~ ${sunday.getMonth() + 1}월 ${sunday.getDate()}일`;

  // 월~일 7일 생성
  for (let i = 0; i < 7; i++) {
    const currentDay = new Date(monday);
    currentDay.setDate(monday.getDate() + i);
    const dateStr = formatDate(currentDay);
    const count = getTodoCount(dateStr);

    const dayEl = document.createElement('div');
    dayEl.className = 'week-day';

    // 오늘 날짜 강조
    if (dateStr === todayStr) {
      dayEl.classList.add('today');
    }

    // 선택된 날짜 표시
    if (dateStr === formatDate(selectedDate)) {
      dayEl.classList.add('selected');
    }

    // 요일 이름
    const nameEl = document.createElement('span');
    nameEl.className = 'day-name';
    nameEl.textContent = dayNames[i];

    // 날짜 숫자
    const numberEl = document.createElement('span');
    numberEl.className = 'day-number';
    numberEl.textContent = currentDay.getDate();

    // Todo 개수 뱃지
    const countEl = document.createElement('span');
    countEl.className = 'day-count';
    countEl.textContent = count;

    dayEl.appendChild(nameEl);
    dayEl.appendChild(numberEl);
    dayEl.appendChild(countEl);

    // 날짜 클릭 시 해당 날짜 선택
    dayEl.addEventListener('click', () => {
      selectedDate = new Date(currentDay);
      renderWeekView();
      renderTodos();
    });

    weekView.appendChild(dayEl);
  }
}

// --- 주차 이동 ---
function changeWeek(offset) {
  selectedDate.setDate(selectedDate.getDate() + offset * 7);
  renderWeekView();
  renderTodos();
}

// --- Todo 추가 ---
function addTodo() {
  const text = todoInput.value.trim();

  if (!text) {
    warningMsg.classList.remove('hidden');
    return;
  }

  warningMsg.classList.add('hidden');

  const newTodo = {
    id: Date.now(),
    text: text,
    completed: false,
    date: formatDate(selectedDate),
  };

  todos.push(newTodo);
  saveTodos();
  todoInput.value = '';
  renderWeekView(); // 개수 뱃지 업데이트
  renderTodos();
}

// --- Todo 완료 토글 ---
function toggleComplete(id) {
  const todo = todos.find((t) => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    saveTodos();
    renderTodos();
  }
}

// --- Todo 삭제 ---
function deleteTodo(id) {
  todos = todos.filter((t) => t.id !== id);
  saveTodos();
  renderWeekView(); // 개수 뱃지 업데이트
  renderTodos();
}

// --- Todo 수정 모드 전환 ---
function startEdit(id) {
  renderTodos(id);
}

// --- Todo 수정 저장 ---
function saveEdit(id, newText) {
  const trimmed = newText.trim();
  if (!trimmed) return;

  const todo = todos.find((t) => t.id === id);
  if (todo) {
    todo.text = trimmed;
  }
  saveTodos();
  renderTodos();
}

// --- 필터 + 날짜에 따라 Todo 목록 필터링 ---
function getFilteredTodos() {
  const dateStr = formatDate(selectedDate);

  let filtered = todos.filter((t) => t.date === dateStr);

  if (currentFilter === 'active') {
    filtered = filtered.filter((t) => !t.completed);
  } else if (currentFilter === 'completed') {
    filtered = filtered.filter((t) => t.completed);
  }

  return filtered;
}

// --- 화면 렌더링 ---
function renderTodos(editingId = null) {
  todoList.innerHTML = '';

  const filteredTodos = getFilteredTodos();

  filteredTodos.forEach((todo) => {
    const li = document.createElement('li');
    li.className = 'todo-item';

    if (editingId === todo.id) {
      const editInput = document.createElement('input');
      editInput.type = 'text';
      editInput.className = 'edit-input';
      editInput.value = todo.text;

      editInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          saveEdit(todo.id, editInput.value);
        }
      });

      const saveBtn = document.createElement('button');
      saveBtn.className = 'btn btn-complete';
      saveBtn.textContent = '저장';
      saveBtn.addEventListener('click', () => {
        saveEdit(todo.id, editInput.value);
      });

      li.appendChild(editInput);
      li.appendChild(saveBtn);
    } else {
      const span = document.createElement('span');
      span.className = 'todo-text' + (todo.completed ? ' completed' : '');
      span.textContent = todo.text;

      const completeBtn = document.createElement('button');
      completeBtn.className = 'btn btn-complete';
      completeBtn.textContent = todo.completed ? '취소' : '완료';
      completeBtn.addEventListener('click', () => toggleComplete(todo.id));

      const editBtn = document.createElement('button');
      editBtn.className = 'btn btn-edit';
      editBtn.textContent = '수정';
      editBtn.addEventListener('click', () => startEdit(todo.id));

      const deleteBtn = document.createElement('button');
      deleteBtn.className = 'btn btn-delete';
      deleteBtn.textContent = '삭제';
      deleteBtn.addEventListener('click', () => deleteTodo(todo.id));

      li.appendChild(span);
      li.appendChild(completeBtn);
      li.appendChild(editBtn);
      li.appendChild(deleteBtn);
    }

    todoList.appendChild(li);
  });

  // Todo가 없으면 빈 상태 메시지 표시
  if (filteredTodos.length === 0) {
    emptyMsg.classList.remove('hidden');
  } else {
    emptyMsg.classList.add('hidden');
  }
}

// --- 필터 탭 클릭 이벤트 ---
filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTodos();
  });
});

// --- 주차 이동 버튼 이벤트 ---
prevWeekBtn.addEventListener('click', () => changeWeek(-1));
nextWeekBtn.addEventListener('click', () => changeWeek(1));

// --- 이벤트 등록 ---
addBtn.addEventListener('click', addTodo);

todoInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    addTodo();
  }
});

// --- 초기화: 주간 뷰 + 목록 렌더링 ---
renderWeekView();
renderTodos();
