<script>
    import '@quickdrawjs/core/quickdraw.css'
    import Canvas from "./lib/Canvas.svelte";
    import Header from "./lib/Header.svelte";
    import socket from "./socket.js";
    import {onMount} from "svelte";
    import Login from "./lib/Login.svelte";
    import Drawers from "./lib/Drawers.svelte";
    import Footer from "./lib/Footer.svelte";
    import {initialPersonalBoard} from "./js/board.js";
    import {localGet, localSet} from "./js/local-storage.js";
    import {initialUser} from "./js/user.js";
    $inspect(board)
    let board = $state({});
    let user = $state({});
    let userLoggedIn = $state(false);
    let friends = $state([]);
    let isPersonalBoard = $state(false);

    $inspect(board?.name, board?.snapshot)

    onMount(() => {
        const personalBoard = localGet('personalBoard');
        if (!personalBoard) {
            localSet('personalBoard', JSON.stringify(initialPersonalBoard));
            board = initialPersonalBoard;
        }

        let savedUser = localGet('user');
        if (!savedUser?.name) {
            localSet('user', JSON.stringify(initialUser));
            userLoggedIn = false;
            return;
        }

        user = savedUser;
        const boardName = localGet("boardName");
        if (boardName && boardName !== 'user board') {
            joinSharedBoard(boardName);
            userLoggedIn = true;
            return;
        }

        loadPersonalBoard();
    })

    function joinSharedBoard(boardName) {
        if (!socket.connected) socket.connect();
        isPersonalBoard = false;
        socket.emit("join", boardName, async (res) => {
            if (!res.success || !res.board?.snapshot?.document) {
                console.error(res?.message);
                return loadPersonalBoard();
            }
            board = res.board;
            localSet('boardName', JSON.stringify(boardName));
        })
    }

    function editProfile(userName) {
        if (typeof userName === "string") user.name = userName;
        userLoggedIn = false;
    }

    function loadPersonalBoard() {
        socket.disconnect();
        board = localGet("personalBoard");
        isPersonalBoard = true;
        userLoggedIn = true;
    }

    function logout() {
        localStorage.clear();
        localSet('personalBoard', JSON.stringify(initialPersonalBoard));
        localSet('user', JSON.stringify(initialUser));
        board = initialPersonalBoard;
        user = initialUser;
        userLoggedIn = false;
    }
</script>

{#if !userLoggedIn}
    <Login bind:user bind:userLoggedIn/>
{:else}
    <Header bind:board {socket} bind:isPersonalBoard {loadPersonalBoard} {joinSharedBoard}/>
    <main id="main">
        <Drawers {user} {friends}/>
        <Canvas {socket} bind:board bind:isPersonalBoard/>
    </main>
    <Footer {user} {socket} {logout} {editProfile} bind:userLoggedIn/>
{/if}