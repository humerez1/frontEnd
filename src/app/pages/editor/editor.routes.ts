import { Routes } from "@angular/router";
import { EditorT } from "./components/editor";

export default [
    // { path: '/', component: ListTemplates },
    { path: 'editor', component: EditorT },
    // { path: 'editor/:id', component: Editor },
    { path: '**', redirectTo: '/' },
] as Routes;