<script>
    import {onMount} from 'svelte';
    import '@quickdrawjs/core/quickdraw.css';
    import socket from "../socket.js";
    import {createQuickdraw} from "@quickdrawjs/core";
    import {initialSnapshot} from "../js/board.js";

    const SNAPSHOT_DELAY = 500;
    let {board = $bindable()} = $props();
    let snapshotTimer;
    let canvasContainer;
    let store = null;

    onMount(() => {
            const canvas = createQuickdraw({
                container: canvasContainer,
                theme: 'light',
                grid: 'none',
                themeToggle: false,
                gridControl: false,
            })
            store = canvas.editor.store;
            store.loadSnapshot(board.snapshot);
            store.listen((diff) => {
                onDrawerAction(diff);
            }, {source: "user"});

            socket.on('diff', onDiff);
            socket.on('clear', clearSnapshot);

            return () => {
                socket.off('diff', onDiff);
                socket.off('clear', clearSnapshot);
                socket.disconnect();
            };
        }
    )

    $effect(() => {
        clearTimeout(snapshotTimer);
        store.loadSnapshot(board.snapshot ?? initialSnapshot);
    });

    function onDrawerAction(diff) {
        socket.emit("diff", diff);
        clearTimeout(snapshotTimer);
        snapshotTimer = setTimeout(() => socket.emit("snapshot", store.getSnapshot()), SNAPSHOT_DELAY);
    }

    function onDiff(diff) {
        store.applyDiff(diff, "remote");
    }

    function clearSnapshot() {
        board.snapshot = initialSnapshot;
    }
</script>

<div id="canvas-container" bind:this={canvasContainer}></div>