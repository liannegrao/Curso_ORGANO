import { Component } from '@angular/core';
import { Livro } from './livro';

@Component({
  selector: 'app-livro',
  imports: [],
  templateUrl: './livro.component.html',
  styleUrl: './livro.component.css'
})
export class LivroComponent {

  alternarFavorito() {
    this.livro.favorito = !this.livro.favorito;
  }

  livro: Livro = {
    titulo: "O Senhor dos Anéis",
    autoria: "J.R.R. Tolkien",
    favorito: false,
    genero: "Fantasia Épica",
    imagem: "https://m.media-amazon.com/images/I/816C1V0nb7L._UF1000,1000_QL80_.jpg"
  }
}
