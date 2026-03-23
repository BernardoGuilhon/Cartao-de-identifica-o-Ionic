import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
// IMPORTES NECESSÁRIOS
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',

  // IMPORTANTE (standalone)
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule],
})
export class HomePage {

  nome: string = '';
  turma: string = '';
  unidade: string = '';
  turno: string = '';
  foto: any = '';

  constructor() {
    // Carregar dados salvos
    this.nome = localStorage.getItem('nome') || '';
    this.turma = localStorage.getItem('turma') || '';
    this.unidade = localStorage.getItem('unidade') || '';
    this.turno = localStorage.getItem('turno') || '';
    this.foto = localStorage.getItem('foto') || '';
  }

  salvarDados() {
    localStorage.setItem('nome', this.nome);
    localStorage.setItem('turma', this.turma);
    localStorage.setItem('unidade', this.unidade);
    localStorage.setItem('turno', this.turno);

    alert('Dados salvos com sucesso!');
  }

  carregarFoto(event: any) {
    const file = event.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onload = () => {
        this.foto = reader.result;
        localStorage.setItem('foto', this.foto);
      };

      reader.readAsDataURL(file);
    }
  }
}


