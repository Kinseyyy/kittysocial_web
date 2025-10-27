export function create_message() {
  const message = document.createElement('div');
  message.classList.add('message');
  message.innerHTML = `
    <!-- message title -->
    <div class="message-title">
      </h2>Meows</h2>
      <i class="uil uil-edit"></i>
    </div>
    <!-- Search Bar -->
    <div class="search-bar">
      <i class="uil uil-search"></i>
      <input type="search" name="navbar-search" id="navbar-search" placeholder="Find a Purr-friend...">
    </div>
    <!-- Function Panel -->
    <div class="function-panel">
      <span class="active">Main Litter</span>
      <span>Cat Chat</span>
      <span>New Scratches</span>
    </div>
  `

  const function_panel = message.querySelector('.function-panel');
  function_panel.addEventListener('click', (e) => {
    if (e.target.classList.contains('active')) return
    const active = function_panel.querySelector('.active');
    active.classList.remove('active')
    e.target.classList.add('active')
  })

  return message;
}