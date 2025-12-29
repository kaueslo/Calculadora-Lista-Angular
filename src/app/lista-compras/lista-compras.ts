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

    /*Mudando a lógica pra adicionar o id, ontem, caso não tenha preenchimento, vai ser 1, se não, ele pega o máximo dos ids e adiciona mais 1*/ 
    itemLista.nome = this.nome;
    const ids = this.lista.map(item => item.id).filter((id): id is number => id !== undefined);
    const novoId = this.lista.length === 0 ? 1 : Math.max(...ids) + 1;

    this.lista.push(itemLista);

    itemLista.id = novoId;
    this.nome = '';

    console.table(this.lista);
  }

  riscarItem(ItemLista: ItemLista){
    ItemLista.comprado = !ItemLista.comprado;
  }

  limparLista(){
    this.lista = [];
  }

  excluirItem(id?: number){
    if(id === undefined) return;
    this.lista = this.lista.filter(item => item.id !== id);
  }
}
