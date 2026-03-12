import { AfterViewInit, OnDestroy, Component, OnInit } from "@angular/core";
import grapesjs, { Editor } from 'grapesjs';
import { MenuItem } from "primeng/api";
import { ButtonModule } from "primeng/button";
import { IconField } from "primeng/iconfield";
import { InputIcon } from "primeng/inputicon";
import { InputTextModule } from "primeng/inputtext";
import { SplitButton } from "primeng/splitbutton";
import { Toolbar } from "primeng/toolbar";

// declare var grapesjs: any;
// var newsLetterPlugin = require('grapesjs-plugin-newsletter');
@Component({
    selector: 'app-editor',
    standalone: true,
    imports: [Toolbar, ButtonModule, SplitButton, InputTextModule, IconField, InputIcon],
    template: `
    <div>
        <div class="card">
            <p-toolbar>
                <ng-template #start>
                    <p-button icon="pi pi-plus" class="mr-2" text severity="secondary" />
                    <p-button icon="pi pi-print" class="mr-2" text severity="secondary" />
                    <p-button icon="pi pi-upload" text severity="secondary" />
                </ng-template>
                <ng-template #center>
                    <p-iconfield iconPosition="left">
                        <p-inputicon styleClass="pi pi-search" />
                        <input type="text" pInputText placeholder="Search" />
                    </p-iconfield>
                </ng-template>
                <ng-template #end>
                    <p-splitbutton label="Save" [model]="items" />
                </ng-template>
            </p-toolbar>
        </div>
        <i class="bx bx-door-open-alt text-2xl text-blue-500"></i>
        <div class="card">
            <div id="gjs" class="relative overflow-hidden h-80 bg-primary text-primary-contrast flex flex-col"> 
            </div>
        </div>
    </div>`,
    styleUrl: ``,
    providers:[]
})
export class EditorT implements AfterViewInit, OnDestroy, OnInit {
    items: MenuItem[] | undefined;
    private editor: Editor | null = null;
    private devices : any[] = [];
    ngOnInit() {
        this.items = [
            {
                label: 'Update',
                icon: 'pi pi-refresh'
            },
            {
                label: 'Delete',
                icon: 'pi pi-times'
            }
        ];
        this.devices = [
            { name: 'Desktop', width: '' },
            { name: 'Mobile', width: '320px' },
            { name: 'Tablet', width: '768px' },
        ];
    }
    ngAfterViewInit () {
        this.editor = grapesjs.init({
            container : '#gjs',
            components: '<div class="txt-red">Hello world!</div>',
            style: '.txt-red{color: red}',
            height: '100vh',
            width: 'auto',
            fromElement: true,
            deviceManager: {
                devices: this.devices || []
            }
        });
    }
    ngOnDestroy() {
    if (this.editor) {
      this.editor.destroy();
    }
  }
}