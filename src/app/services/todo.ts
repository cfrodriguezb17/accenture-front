import { Injectable, signal } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { Task, Category } from '../models/todo';

@Injectable({
  providedIn: 'root'
})

export class TodoService {
  private _storage: Storage | null = null;

  private tasksSignal = signal<Task[]>([]);
  private categoriesSignal = signal<Category[]>([
    { id: '1', name: 'General', color: 'primary' },
    { id: '2', name: 'Trabajo', color: 'danger' },
    { id: '3', name: 'Personal', color: 'success' }
  ]);

  public tasks = this.tasksSignal.asReadonly();
  public categories = this.categoriesSignal.asReadonly();

  constructor(private storage: Storage) {
    this.init();
  }

  async init() {
    const storage = await this.storage.create();
    this._storage = storage;
    this.loadData();
  }

  async loadData() {
    const savedTasks = await this._storage?.get('tasks');
    const savedCats = await this._storage?.get('categories');

    if (savedTasks) this.tasksSignal.set(savedTasks);
    if (savedCats) this.categoriesSignal.set(savedCats);
  }


  addTask(title: string, categoryId: string) {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      isCompleted: false,
      categoryId
    };
    this.tasksSignal.update(tasks => [...tasks, newTask]);
    this.saveData();
  }

  toggleComplete(taskId: string) {
    this.tasksSignal.update(tasks =>
      tasks.map(t => t.id === taskId ? { ...t, isCompleted: !t.isCompleted } : t)
    );
    this.saveData();
  }

  deleteTask(taskId: string) {
    this.tasksSignal.update(tasks => tasks.filter(t => t.id !== taskId));
    this.saveData();
  }

  addCategory(name: string) {
    const newCat: Category = {
      id: Date.now().toString(),
      name,
      color: 'medium'
    };
    this.categoriesSignal.update(cats => [...cats, newCat]);
    this.saveData();
  }

  deleteCategory(catId: string) {
    this.categoriesSignal.update(cats => cats.filter(c => c.id !== catId));
    this.saveData();
  }

  private saveData() {
    this._storage?.set('tasks', this.tasksSignal());
    this._storage?.set('categories', this.categoriesSignal());
  }
}