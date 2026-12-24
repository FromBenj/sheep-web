<script>
    import {boardInputAnim} from "../js/header.svelte.js";

    let {loadPersonalBoard, joinSharedBoard, board = $bindable()} = $props();
    let boardTitle, boardInput, boardBtn;

    $effect(() => {
        boardTitle.innerHTML = board.name === 'user board' ? `Tu <span>cuadrito</span>` : `Bienvenidos en <span>${board.name || '...'}</span>!`;
    })

    function chooseBoard(event) {
        console.log(event)
        event.preventDefault();
        boardInputAnim(boardTitle, boardInput, boardBtn);
        const cleanName = boardInput.value?.trim()?.toLowerCase();
        if (!cleanName) return;
        if (cleanName === "yo") {
            loadPersonalBoard();
            return;
        }
        joinSharedBoard(cleanName);
        boardInput.value = '';
    }
</script>

<header id="header">
    <div class="flex-center-left">
        <button id="header-logo-btn" onclick={() => loadPersonalBoard()}>
            <img id="header-logo" src="/icons/logo.svg" alt="Main logo">
        </button>
    </div>
    <h1 id="board-title" bind:this={boardTitle}>...</h1>

    <form id="board-form" onsubmit={chooseBoard}>
        <input id="board-input" bind:this={boardInput} placeholder="buscar"/>
        <button id="board-btn" bind:this={boardBtn}>
            <img src="/icons/search.svg" alt="Find board">
        </button>
    </form>
</header>