document.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('user'));
    const navUl = document.querySelector('nav ul');

    if (user && navUl) {
        // User is logged in

        // Find Login and Registration links
        const loginLink = navUl.querySelector('a[href="login.html"]');
        const registerLink = navUl.querySelector('a[href="registration.html"]');

        // Remove them if they exist
        if (loginLink) loginLink.parentElement.remove();
        if (registerLink) registerLink.parentElement.remove();

        // Add Welcome Message
        const welcomeLi = document.createElement('li');
        welcomeLi.innerHTML = `<a href="#"><i class="fa-solid fa-user"></i> ${user.fullname || user.username}</a>`;
        navUl.appendChild(welcomeLi);

        // Add Logout Button
        const logoutLi = document.createElement('li');
        logoutLi.innerHTML = `<a href="#" id="logoutBtn"><i class="fa-solid fa-right-from-bracket"></i> LOGOUT</a>`;
        navUl.appendChild(logoutLi);

        // Handle Logout
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                localStorage.removeItem('user');
                alert('Logged out successfully!');
                window.location.href = 'index.html';
            });
        }
    }
});
