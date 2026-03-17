import { CommonModule } from '@angular/common';
import { Component, inject, Inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('to-do');

  newTask = ''
  listItems: { text: string, completed: boolean }[] = []

  addTask() {
    if (this.newTask.trim()!=='') {
      this.listItems.push({ text: this.newTask, completed: false })
      this.newTask = ''
    }
  }

  toggleTask(i: number) {
    this.listItems[i].completed = !this.listItems[i].completed
  }

  editTask(i:number){
    this.newTask= this.listItems[i].text
    this.listItems.splice(i,1)
  }

  deleteTask(i:number){
    this.listItems.splice(i,1)
  }

}
