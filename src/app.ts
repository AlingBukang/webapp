interface Todo {
    text: string;
    completed: boolean;
}

class TodoApp {
    private todos: Todo[] = [];
    private input: HTMLInputElement;
    private list: HTMLUListElement;

    constructor() {
        this.input = document.querySelector('#todo-input') as HTMLInputElement;
        this.list = document.querySelector('#todo-list') as HTMLUListElement;
        
        document.querySelector('#add-todo')?.addEventListener('click', () => {
            this.addTodo();
        });
    }

    private addTodo(): void {
        const text = this.input.value.trim();
        if (text) {
            this.todos.push({ text, completed: false });
            this.input.value = '';
            this.renderTodos();
        }
    }

    private renderTodos(): void {
        this.list.innerHTML = '';
        this.todos.forEach((todo, index) => {
            const li = document.createElement('li');
            li.textContent = todo.text;
            if (todo.completed) {
                li.classList.add('completed');
            }
            li.addEventListener('click', () => {
                this.toggleTodo(index);
            });
            this.list.appendChild(li);
        });
    }

    private toggleTodo(index: number): void {
        this.todos[index].completed = !this.todos[index].completed;
        this.renderTodos();
    }
}

window.addEventListener('load', () => {
    new TodoApp();
}); 