import { Component, computed, signal } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonCheckbox,
  IonItemSliding,
  IonItemOptions,
  IonItemOption,
  IonFab,
  IonFabButton,
  IonIcon,
  IonSelect,
  IonSelectOption,
  IonButton,
  IonButtons,
  IonBadge,
  AlertController,
  ModalController,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { add, trash, create } from 'ionicons/icons';
import { TodoService } from '../services/todo';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonCheckbox,
    IonItemSliding,
    IonItemOptions,
    IonItemOption,
    IonFab,
    IonFabButton,
    IonIcon,
    IonSelect,
    IonSelectOption,
    IonButton,
    IonButtons,
    IonBadge,
  ],
})
export class HomePage {
  selectedCategoryFilter = signal<string>('all');

  filteredTasks = computed(() => {
    const filter = this.selectedCategoryFilter();
    const tasks = this.todoService.tasks();

    if (filter === 'all') return tasks;
    return tasks.filter((t) => t.categoryId === filter);
  });
  constructor(
    public todoService: TodoService,
    private alertCtrl: AlertController
  ) {
    addIcons({ add, trash, create });
  }

  getCategoryName(id: string) {
    return (
      this.todoService.categories().find((c) => c.id === id)?.name || 'Sin Cat.'
    );
  }

  getCategoryColor(id: string) {
    return (
      this.todoService.categories().find((c) => c.id === id)?.color || 'medium'
    );
  }

  async openAddTaskAlert() {
    const categories = this.todoService.categories();

    const categoryInputs = categories.map((cat) => ({
      type: 'radio' as const,
      label: cat.name,
      value: cat.id,
      checked: false,
    }));
    if (categoryInputs.length > 0) categoryInputs[0].checked = true;

    const alert = await this.alertCtrl.create({
      header: 'Nueva Tarea',
      inputs: [
        {
          name: 'title',
          type: 'text',
          placeholder: '¿Qué necesitas hacer?',
        },
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Crear',
          handler: (data) => {
            if (!data.title) return;
            let catId = this.selectedCategoryFilter();
            if (catId === 'all') {
              catId = categories[0]?.id;
            }
            this.todoService.addTask(data.title, catId);
          },
        },
      ],
    });
    await alert.present();
  }

  async openAddCategoryAlert() {
    const alert = await this.alertCtrl.create({
      header: 'Nueva Categoría',
      inputs: [{ name: 'name', type: 'text', placeholder: 'Nombre categoría' }],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Guardar',
          handler: (data) => {
            if (data.name) this.todoService.addCategory(data.name);
          },
        },
      ],
    });
    await alert.present();
  }
}
