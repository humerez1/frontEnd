import { AfterViewInit, OnDestroy, Component } from "@angular/core";
import grapesjs from 'grapesjs';

// declare var grapesjs: any;
// var newsLetterPlugin = require('grapesjs-plugin-newsletter');
@Component({
    selector: 'app-index',
    standalone: true,
    imports: [],
    template: `
    <div>
        <div class="card">
            <div id="gjs" class="relative overflow-hidden h-80 bg-primary text-primary-contrast flex flex-col"> 
            </div>
        </div>
    </div>`,
    styleUrl: ``,
    providers:[]
})
export class Index implements AfterViewInit, OnDestroy {
    editor: any;
    ngAfterViewInit () {
        this.editor = grapesjs.init({
            container : '#gjs',
            components: '<div class="txt-red">Hello world!</div>',
            style: '.txt-red{color: red}',
            height: '100vh',
            width: 'auto',
            fromElement: true,
        });
    }
    ngOnDestroy() {
    if (this.editor) {
      this.editor.destroy();
    }
  }
}