declare module "svelte-color-picker" {
    import { SvelteComponent } from "svelte";

    export class HsvPicker extends SvelteComponent<
        { startColor?: string },
        { colorChange: CustomEvent<{ r: number; g: number; b: number; a: number }> }
    > {}
}

declare module "svelte-icons/fa/*.svelte" {
    import { SvelteComponent } from "svelte";

    export default class Icon extends SvelteComponent {}
}
