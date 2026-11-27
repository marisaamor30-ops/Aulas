import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-array',
  styleUrl: './array.css',
  templateUrl: './array.html',
})
export class Array {
  numero: number = 40;
  /***Queremos o predio numeros */
  numeros: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 1000];

  /**var de string */
  localstring: string = 'Olá Mariza';
  /**Queremos o predio de strings */
  localstrings: string[] = [
    'Mariza',
    'roberta',
    'carlos',
    'nuno',
    'mario',
    'ivone',
    '5000',
    'tony',
  ];

  construtor() {
    console.log(this.numeros[0]);
    console.log(this.numeros[9]);

    // console.log(this.numeros[10]); não tem no array
    /**criamos uma variavel Local "i" e fazemos a comparação dela com outro numero e depois o incremento*/
    for (let i = 0; i < this.numeros.length; i++) {
      const element = this.numeros[i];
      console.log('meu Indice, ou meu Andar: ', i, 'Meu Predio de numeros: ', element);
    }

    console.log('*********');
    console.log(this.localstrings[0]);

    for (let i = 0; i < this.localstrings.length; i++) {
      const element = this.localstrings[i];
      console.log('meu Indice, ou meu Andar de string: ', i, 'Meu Predio de strings: ', element);
    }
  }
}
