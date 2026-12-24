<script>
    let {socket, editProfile, logout,  user = $bindable()} = $props();
    let connected = $state(false);

    $effect(() => {
        if (!socket) return
        const onConnect = () => (connected = true);
        const onDisconnect = () => (connected = false);
        connected = socket.connected;
        socket.on('connect', onConnect);
        socket.on('disconnect', onDisconnect);

        return () => {
            socket.off('connect', onConnect);
            socket.off('disconnect', onDisconnect);
        }
    })
</script>

<footer>
    <div id="footer-actions">
        <button id="profile-edit-btn" onclick={() => editProfile(user?.name || '')}>
            <img src="/icons/profile.svg" alt="Edit user">
        </button>
        <img id="socket-connection" src={connected ? '/icons/antenna.svg' : '/icons/antenna-off.svg'}
             alt="Socket connection">
        <button id="user-logout" onclick={logout}>
            <img src="/icons/log-out.svg" alt="Log out">
        </button>
    </div>
</footer>