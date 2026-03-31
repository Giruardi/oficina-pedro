import { Injectable } from '@angular/core';
import { Veiculo } from './veiculo.model';

@Injectable({
  providedIn: 'root'
})
export class VeiculoService {
  // Array interno simulando banco de dados 
  private listaVeiculos: Veiculo[] = [];
  private proximoId = 1;

  listar() { return this.listaVeiculos; }

  inserir(item: Veiculo) {
    item.id = this.proximoId++;
    this.listaVeiculos.push(item);
  }

  remover(id: number) {
    this.listaVeiculos = this.listaVeiculos.filter(v => v.id !== id);
  }

  alterar(item: Veiculo) {
    const index = this.listaVeiculos.findIndex(v => v.id === item.id);
    if (index !== -1) this.listaVeiculos[index] = item;
  }
}