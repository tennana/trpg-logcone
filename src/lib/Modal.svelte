<script lang="ts">
	import {createEventDispatcher, onDestroy, onMount} from 'svelte';

	const dispatch = createEventDispatcher();
	const close = () => dispatch('close');

	let modal: HTMLDivElement;

	const handle_keydown = (e: KeyboardEvent) => {
		if (e.key === 'Escape') {
			close();
			return;
		}

		if (e.key === 'Tab') {
			// trap focus
			const tabbable = Array.from(modal.querySelectorAll('*')).filter(
				(node): node is HTMLElement | SVGElement =>
					(node instanceof HTMLElement || node instanceof SVGElement) && node.tabIndex >= 0
			);
			if (tabbable.length === 0) return;

			let index = tabbable.findIndex(node => node === document.activeElement);
			if (index === -1 && e.shiftKey) index = 0;

			index += tabbable.length + (e.shiftKey ? -1 : 1);
			index %= tabbable.length;

			tabbable[index].focus();
			e.preventDefault();
		}
	};

	const previously_focused = typeof document === 'undefined' ? null : document.activeElement;

    onDestroy(() => {
      if (previously_focused && (previously_focused instanceof HTMLElement || previously_focused instanceof SVGElement)) {
        previously_focused.focus();
      }
    });

	onMount(() => {
		modal.scrollTo(0,0)
    })
</script>

<svelte:window on:keydown={handle_keydown}/>

<button type="button" class="modal-background" aria-label="閉じる" tabindex="-1" on:click={close}></button>

<div class="modal" role="dialog" aria-modal="true" bind:this={modal}>
    <slot name="header"></slot>
    <hr>
    <slot></slot>
    <hr>

    <!-- svelte-ignore a11y-autofocus -->
    <button autofocus on:click={close}>Close</button>
</div>

<style>
    .modal-background {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        border: 0;
        border-radius: 0;
        box-shadow: none;
        padding: 0;
        background: rgba(0,0,0,0.3);
    }

    .modal {
        position: absolute;
        left: 50%;
        top: 50%;
        width: calc(100vw - 4em);
        max-width: 60em;
        max-height: calc(100vh - 4em);
        overflow: auto;
        transform: translate(-50%,-50%);
        padding: 1em;
        border-radius: 0.2em;
        background: white;
    }

    button {
        display: block;
    }
</style>