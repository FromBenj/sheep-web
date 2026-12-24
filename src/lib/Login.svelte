<script>
    import {onMount} from "svelte";
    import {localGet, localSet} from "../js/local-storage.js";

    let {user = $bindable(), userLoggedIn = $bindable()} = $props();
    let userNameInput, avatarInput;
    $inspect(user.name)
    onMount(() => {
        if (user?.name) userNameInput.value = user.name;
    })

    async function toDataURL(file) {
        const bytes = new Uint8Array(await file.arrayBuffer());
        return `data:${file.type};base64,${bytes.toBase64()}`;
    }

    async function login(event) {
        event.preventDefault();
        const cleanName = userNameInput.value?.trim();
        userNameInput.value = '';
        if (!cleanName) return;

        user.name = cleanName;
        const image = avatarInput.files?.[0];
        if (image && image.size < 3 * 1024 * 1024) {
            user.avatar = await toDataURL(image);
        }
        localSet('user', JSON.stringify($state.snapshot(user)));
        userLoggedIn = true;
    }
</script>

<div id="login-title-container">
    <h1 id="login-title">Cómo te llamas, cariño?</h1>
</div>
<form id="user-form" onsubmit={login}>
    <div id="login-name-container">
        <div class="login-input-title">Nombre</div>
        <input id="user-name-input" bind:this={userNameInput} minlength="1" maxlength="15" placeholder=""/>
    </div>
    <div id="login-avatar-container">
        <div class="login-input-title">Foto</div>
        <div id="login-drop-container">
            <label>
            <input bind:this={avatarInput} type="file" accept="image/*"/>
            <img id="login-drop-avatar-icon" src="/icons/arrow-down.svg" alt="Drop here your avatar">
            </label>
        </div>
    </div>
    <div id="login-submit-container">
        <button id="login-submit-btn">
            <img id="login-submit-icon" src="/icons/flower.svg" alt="Log in">
        </button>
    </div>
</form>