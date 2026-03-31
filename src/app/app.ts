import { Component } from '@angular/core';
import { Veiculo } from './veiculo.model';
import { VeiculoService } from './veiculo.service';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.html', 
  styleUrls: ['./app.css']
  
})
export class AppComponent {
  // Objeto para o formulário (requisito técnico)
  veiculo: Veiculo = this.limparCampos();
  lista: Veiculo[] = [];
  editando = false;

  constructor(private service: VeiculoService) {
    this.atualizarLista();
  }

  atualizarLista() {
    this.lista = this.service.listar();
  }

  salvar() {
    if (this.editando) {
      this.service.alterar(this.veiculo);
    } else {
      this.service.inserir(this.veiculo);
    }
    this.cancelar();
    this.atualizarLista();
  }

  editar(item: Veiculo) {
    this.veiculo = { ...item }; 
    this.editando = true;
  }

  excluir(id: number) {
    if (confirm('Deseja realmente excluir?')) {
      this.service.remover(id);
      this.atualizarLista();
    }
  }

  cancelar() {
    this.veiculo = this.limparCampos();
    this.editando = false;
  }

  private limparCampos(): Veiculo {
    return { 
      id: 0, nomeCliente: '', endereco: '', telefone: '', 
      nomeCarro: '', placa: '', servico: '', orcamento: '', 
      preco: 0, total: 0 
    };
  }
}