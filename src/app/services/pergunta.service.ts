import { Injectable } from "@angular/core";
import { Pergunta } from "../models/pergunta.model";

@Injectable({
    providedIn: 'root'
})
export class PerguntaService {
    private perguntas: Pergunta[] = [
        {
            enunciado: 'Qual é o resultado da soma 2 + 2?',
            alternativas: ['2', '3', '4', '5'],
            indiceAlternativaCorreta: 2
        },
        {
            enunciado: 'Qual é o resultado da soma 1 + 2',
            alternativas: ['2', '3', '4', '5'],
            indiceAlternativaCorreta: 1
        }
    ];

    private respostasUsuario: (number | null)[] = [];

    obterPerguntas(): Pergunta[] {
        return this.perguntas;
    }

    obterRespostasUsuario(): (number | null)[] {
        return this.respostasUsuario;
    }

    salvarRespostaUsuario(indicePergunta: number, indiceAlternativa: number | null): void {
        this.respostasUsuario[indicePergunta] = indiceAlternativa;
    }

    calcularResultado(): number {
        let totalPerguntas = this.perguntas.length;
        let acertos = 0;

        this.perguntas.forEach((pergunta, indice) => {
            if (this.respostasUsuario[indice] === pergunta.indiceAlternativaCorreta) {
                acertos++;
            }
        });

        const porcentagemAcertos = Math.round(acertos / totalPerguntas * 100);

        return porcentagemAcertos;
    }

    reiniciarQuiz(): void {
        this.respostasUsuario.fill(null);
    }
}