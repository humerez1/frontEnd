import { Component } from "@angular/core";

@Component({
    selector: 'app-index',
    standalone: true,
    imports: [],
    template: `Estoy aqui`,
    host: {
        class: 'grid grid-cols-12 gap-8 mb-4'
    },
    providers:[]
})
export class Index {}