export const create_post = (profile) => {
  const form = document.createElement('form');
  form.classList.add('create-post');
  form.innerHTML = `
    <div class="profile-photo">
      <img src="${profile.img_src}" alt="profile photo">
    </div>
    <input type="text" id="create-post" placeholder="Got something to meow about, ${profile.name}?">
    <input type="submit" value="Meow!" class="btn btn-primary">
  `
  return form
}
