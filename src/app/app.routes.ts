import { Routes } from '@angular/router';
import { PerguntaComponent } from './perguntas/pergunta/pergunta';
import { ResultadoComponent } from './perguntas/resultado/resultado';

export const routes: Routes = [
    { path: '', redirectTo: '/perguntas', pathMatch: 'full' },
    { path: 'perguntas', component: PerguntaComponent },
    { path: 'resultado', component: ResultadoComponent }
];
