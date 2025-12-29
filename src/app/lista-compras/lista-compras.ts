import { Component } from '@angular/core';
import { ItemLista } from './itemlista';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista-compras',
  imports: [FormsModule, CommonModule],
  templateUrl: './lista-compras.html',
  styleUrl: './lista-compras.scss',
})
export class ListaCompras {
  nome: string ='';
  lista: ItemLista[] = [];

  adicionarItem(){
    let itemLista = new ItemLista();

    itemLista.nome = this.nome;
    itemLista.id = this.lista.length + 1;

    this.lista.push(itemLista);

    this.nome = '';

    console.table(this.lista);
  }

  riscarItem(ItemLista: ItemLista){
    ItemLista.comprado = !ItemLista.comprado;
  }

  limparLista(){
    this.lista = [];
  }
}
