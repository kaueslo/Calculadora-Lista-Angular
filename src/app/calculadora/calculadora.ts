import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-calculadora',
  imports: [FormsModule, CommonModule],
  templateUrl: './calculadora.html',
  styleUrl: './calculadora.scss',
})
export class Calculadora {
  numero1: number = 0;
  numero2: number = 0;
  resultado: number = 0;
  operacao: string = 'somar';

  calcular(){
    switch(this.operacao){
      case 'somar':
        this.resultado = this.numero1 + this.numero2
        break;

      case 'subtrair':
        this.resultado = this.numero1 - this.numero2;
        break;

      case 'multiplicar':
        this.resultado = this.numero1 * this.numero2;
        break;

      case 'dividir':
        if(this.numero2 === 0){
          alert('Não é possível dividir por 0')
          this.resultado = 0;
          return;
        }
        this.resultado = this.numero1 / this.numero2;
        break;
    }
  }
}
