import { Component } from '@angular/core';
import { PerguntaService } from '../../services/pergunta.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-resultado',
    imports: [],
    templateUrl: './resultado.html',
    styleUrl: './resultado.css'
})
export class ResultadoComponent {
    resultado: number | null = null;

    constructor(
        private perguntaService: PerguntaService,
        private router: Router
    ) { }

    ngOnInit(): void {
        this.resultado = this.perguntaService.calcularResultado();
    }

    reiniciarQuiz(): void {
        this.perguntaService.reiniciarQuiz();
        this.router.navigate(['/perguntas']);
    }
}
