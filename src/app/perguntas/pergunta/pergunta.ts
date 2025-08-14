import { Component, OnInit } from '@angular/core';
import { Pergunta } from '../../models/pergunta.model';
import { PerguntaService } from '../../services/pergunta.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-pergunta',
    imports: [ FormsModule ],
    templateUrl: './pergunta.html',
    styleUrl: './pergunta.css'
})
export class PerguntaComponent implements OnInit {
    perguntas: Pergunta[] = [];
    indicePerguntaAtual: number = 0;
    indiceRespostaSelecionada: number | null = null;

    constructor (
        private perguntaService: PerguntaService,
        private router: Router
    ) { }

    ngOnInit(): void {
        this.perguntas = this.perguntaService.obterPerguntas();
    }

    get perguntaAtual(): Pergunta {
        return this.perguntas[this.indicePerguntaAtual];
    }

    get ehPrimeiraPergunta(): boolean {
        return this.indicePerguntaAtual === 0;
    }

    get ehUltimaPergunta(): boolean {
        return this.indicePerguntaAtual === this.perguntas.length - 1;
    }

    onRespostaSelecionada(indiceRespostaSelecionada: number): void {
        this.perguntaService.salvarRespostaUsuario(this.indicePerguntaAtual, indiceRespostaSelecionada);
        this.indiceRespostaSelecionada = indiceRespostaSelecionada;
    }

    voltarPergunta(): void {
        if (this.ehPrimeiraPergunta) {
            return;
        }

        this.perguntaService.salvarRespostaUsuario(this.indicePerguntaAtual, this.indiceRespostaSelecionada);
        this.indicePerguntaAtual--;
        this.marcarAlternativaAtual();
    }

    avancarPergunta(): void {
        if (this.ehUltimaPergunta) {
            return;
        }

        this.perguntaService.salvarRespostaUsuario(this.indicePerguntaAtual, this.indiceRespostaSelecionada);
        this.indicePerguntaAtual++;
        this.marcarAlternativaAtual();
    }

    finalizarQuiz(): void {
        this.perguntaService.salvarRespostaUsuario(this.indicePerguntaAtual, this.indiceRespostaSelecionada);
        this.router.navigate(['/resultado']);
    }

    private marcarAlternativaAtual(): void {
        const respostasUsuario = this.perguntaService.obterRespostasUsuario();
        this.indiceRespostaSelecionada = respostasUsuario[this.indicePerguntaAtual] ?? null;
    }

    pergunta: string = "aaa";
}
