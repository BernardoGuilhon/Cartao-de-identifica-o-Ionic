import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sobre',
  templateUrl: 'sobre.page.html',
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule],
})
export class SobrePage {

  nome: string = '';
  turma: string = '';
  unidade: string = '';
  turno: string = '';
  foto: any = '';

  constructor() {
    this.nome = localStorage.getItem('nome') || '';
    this.turma = localStorage.getItem('turma') || '';
    this.unidade = localStorage.getItem('unidade') || '';
    this.turno = localStorage.getItem('turno') || '';
    this.foto = localStorage.getItem('foto') || '';
  }
}
