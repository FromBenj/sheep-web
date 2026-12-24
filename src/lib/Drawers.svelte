<script>
    let {user} = $props();
</script>

<div id="drawers-container">
    <div class="drawer">
        <h2 class="drawer-name">{user.name ?? 'Tú'}</h2>
        {#if user.avatar}
            <img class="drawer-avatar" src="{user.avatar}" alt="User avatar">
        {/if}
    </div>
</div>