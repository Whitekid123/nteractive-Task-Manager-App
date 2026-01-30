document.addEventListener('DOMContentLoaded', () => {
    const KEY = 'taskManagerData';
    let tasks = [];

    // DOM References
    const inputs = {
        task: document.getElementById('taskInput'),
        search: document.getElementById('searchInput'),
        addBtn: document.getElementById('addTaskBtn'),
        clearBtn: document.getElementById('clearCompletedBtn')
    };
    
    const display = {
        list: document.getElementById('taskList'),
        empty: document.getElementById('emptyState'),
        date: document.getElementById('dateDisplay'),
        toast: document.getElementById('toastContainer'),
        filters: document.querySelectorAll('.filter-btn')
    };

    // Icons
    const ICONS = {
        success: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>',
        error: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>',
        trash: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>'
    };

    const init = () => {
        try {
            const stored = localStorage.getItem(KEY);
            if (stored) tasks = JSON.parse(stored);
        } catch (e) {
            console.error(e);
            showToast("Error loading data", "error");
        }
        
        display.date.textContent = new Date().toLocaleDateString(undefined, { 
            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
        });
        
        render();
        bindEvents();
    };

    const save = () => {
        try {
            localStorage.setItem(KEY, JSON.stringify(tasks));
            render();
        } catch (e) {
            showToast("Storage error", "error");
        }
    };

    // Core Logic
    const addTask = (text) => {
        if (!text.trim()) return;
        tasks.unshift({
            id: Date.now(),
            text: text.trim(),
            completed: false,
            createdAt: new Date().toISOString()
        });
        save();
        showToast("Task added");
    };

    const deleteTask = (id) => {
        tasks = tasks.filter(t => t.id !== id);
        save();
        showToast("Task deleted");
    };

    const toggleComplete = (id) => {
        const task = tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            save();
        }
    };

    const editTask = (id, newText) => {
        if (!newText.trim()) return render();
        const task = tasks.find(t => t.id === id);
        if (task) {
            task.text = newText.trim();
            save();
            showToast("Task updated");
        }
    };

    const clearCompleted = () => {
        const count = tasks.filter(t => t.completed).length;
        if (!count) return;
        
        if (confirm(`Delete ${count} completed task(s)?`)) {
            tasks = tasks.filter(t => !t.completed);
            save();
            showToast("Cleared completed tasks");
        }
    };

    // UI
    const escape = (str) => {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    };

    const render = () => {
        const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
        const query = inputs.search.value.toLowerCase();

        const filtered = tasks.filter(task => {
            const matchesSearch = task.text.toLowerCase().includes(query);
            if (activeFilter === 'active') return !task.completed && matchesSearch;
            if (activeFilter === 'completed') return task.completed && matchesSearch;
            return matchesSearch;
        });

        display.list.innerHTML = filtered.map(task => `
            <li class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
                <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
                <span class="task-content" title="Double-click to edit">${escape(task.text)}</span>
                <div class="task-actions">
                    <button class="action-btn delete">${ICONS.trash}</button>
                </div>
            </li>
        `).join('');

        // Re-attach listeners to dynamic elements
        document.querySelectorAll('.task-checkbox').forEach(box => {
            box.addEventListener('change', (e) => toggleComplete(Number(e.target.closest('li').dataset.id)));
        });

        document.querySelectorAll('.action-btn.delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const li = e.target.closest('li');
                li.style.opacity = '0';
                setTimeout(() => deleteTask(Number(li.dataset.id)), 200);
            });
        });

        document.querySelectorAll('.task-content').forEach(span => {
            span.addEventListener('dblclick', (e) => {
                const li = e.target.closest('li');
                const id = Number(li.dataset.id);
                // Prevent editing if completed
                if (tasks.find(t => t.id === id)?.completed) return;
                
                const input = document.createElement('input');
                input.className = 'edit-input';
                input.value = e.target.textContent;
                li.replaceChild(input, e.target);
                input.focus();

                const handleSave = () => editTask(id, input.value);
                input.addEventListener('blur', handleSave);
                input.addEventListener('keydown', e => {
                    if (e.key === 'Enter') input.blur();
                    if (e.key === 'Escape') render();
                });
            });
        });

        // Empty States
        display.empty.style.display = filtered.length ? 'none' : 'flex';
        display.empty.querySelector('p').textContent = (tasks.length && !filtered.length) 
            ? 'No matching tasks' 
            : 'No tasks found';
            
        inputs.clearBtn.style.display = tasks.some(t => t.completed) ? 'block' : 'none';
    };

    const showToast = (msg, type = 'success') => {
        const el = document.createElement('div');
        el.className = `toast ${type}`;
        el.innerHTML = `${ICONS[type] || ''}<span>${msg}</span>`;
        display.toast.appendChild(el);
        setTimeout(() => {
            el.style.opacity = '0';
            setTimeout(() => el.remove(), 300);
        }, 3000);
    };

    const bindEvents = () => {
        const handleAdd = () => {
            if (inputs.task.value.trim()) {
                addTask(inputs.task.value);
                inputs.task.value = '';
            }
        };

        inputs.addBtn.addEventListener('click', handleAdd);
        inputs.task.addEventListener('keydown', e => e.key === 'Enter' && handleAdd());
        
        inputs.search.addEventListener('input', render);
        inputs.clearBtn.addEventListener('click', clearCompleted);

        display.filters.forEach(btn => {
            btn.addEventListener('click', () => {
                display.filters.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                render();
            });
        });
    };

    init();
});