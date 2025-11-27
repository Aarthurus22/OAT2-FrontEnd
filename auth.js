// ===============================
// Sistema de Login / Registro
// Com validação de nome e e-mail
// ===============================

// Recupera usuários salvos no localStorage
function getUsers() {
    try {
        return JSON.parse(localStorage.getItem('pcbuilder_users') || '[]');
    } catch (e) {
        return [];
    }
}

// Salva usuários no localStorage
function saveUsers(u) {
    localStorage.setItem('pcbuilder_users', JSON.stringify(u));
}

// Exibe mensagens de erro ou sucesso
function showMsg(el, txt, ok) {
    el.textContent = txt;
    el.style.color = ok ? '#bff3d6' : '#ffd6d6';
}

// Validação simples de e‑mail usando regex
function isValidEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}

// Abre modal
function openAuthModal() {
    document.getElementById('auth-modal-overlay').classList.add('show');
}

// Fecha modal
function closeAuthModal() {
    document.getElementById('auth-modal-overlay').classList.remove('show');
}

// Atualiza UI do menu quando usuário está logado
function updateAuthUI() {
    const user = JSON.parse(localStorage.getItem('pcbuilder_currentUser') || 'null');
    const authItem = document.getElementById('auth-nav-item');
    const userItem = document.getElementById('user-nav-item');

    if (user && user.name) {
        if (authItem) authItem.classList.add('d-none');
        if (userItem) {
            userItem.classList.remove('d-none');
            const ug = document.getElementById('user-greeting');
            const nameSpan = ug ? ug.querySelector('.user-name') : null;
            if (nameSpan) nameSpan.textContent = 'Olá, ' + user.name;
        }
    } else {
        if (authItem) authItem.classList.remove('d-none');
        if (userItem) userItem.classList.add('d-none');
    }
}

// Logout
function logoutUser() {
    localStorage.removeItem('pcbuilder_currentUser');
    updateAuthUI();
}
// Logout com redirecionamento em páginas específicas
function logoutUserAndRedirectIfNeeded() {
    logoutUser();
    try {
        const p = window.location.pathname.toLowerCase();
        if (p.includes('montar_pc.html') || p.includes('pcs_montados.html')) {
            window.location.href = 'index.html';
        }
    } catch (e) {
        // se algo falhar, apenas ignore
    }
}

// ===============================
// Eventos e Lógica de Autenticação
// ===============================

document.addEventListener('DOMContentLoaded', () => {
    updateAuthUI();

    const overlay = document.getElementById('auth-modal-overlay');
    const closeBtn = document.getElementById('auth-close');

    if (closeBtn) closeBtn.addEventListener('click', closeAuthModal);
    if (overlay) overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeAuthModal();
    });

    // Alternância entre abas Entrar / Cadastrar
    const tabLogin = document.getElementById('tab-login');
    const tabRegister = document.getElementById('tab-register');
    const loginPanel = document.getElementById('login-form');
    const regPanel = document.getElementById('register-form');

    if (tabLogin) tabLogin.addEventListener('click', () => {
        tabLogin.classList.add('active');
        tabRegister.classList.remove('active');
        loginPanel.classList.remove('hidden');
        regPanel.classList.add('hidden');
    });

    if (tabRegister) tabRegister.addEventListener('click', () => {
        tabRegister.classList.add('active');
        tabLogin.classList.remove('active');
        regPanel.classList.remove('hidden');
        loginPanel.classList.add('hidden');
    });

    // ===============================
    // LOGIN
    // ===============================

    const btnLogin = document.getElementById('btn-login');
    const loginEmail = document.getElementById('login-email');
    const loginPass = document.getElementById('login-pass');
    const loginMsg = document.getElementById('login-msg');

    if (btnLogin) btnLogin.addEventListener('click', () => {
        const email = (loginEmail.value || '').trim().toLowerCase();
        const pass = loginPass.value || '';

        if (!email || !pass) {
            showMsg(loginMsg, 'Preencha e-mail e senha', false);
            return;
        }

        if (!isValidEmail(email)) {
            showMsg(loginMsg, 'E-mail inválido', false);
            return;
        }

        const users = getUsers();
        const u = users.find(x => x.email === email && x.password === pass);

        if (u) {
            localStorage.setItem('pcbuilder_currentUser', JSON.stringify({ name: u.name, email: u.email }));
            showMsg(loginMsg, 'Entrou com sucesso ✅', true);
            setTimeout(() => { closeAuthModal(); updateAuthUI(); }, 700);
        } else {
            showMsg(loginMsg, 'Credenciais inválidas', false);
        }
    });

    // Logout item in dropdown
    const logoutDropdown = document.getElementById('logout-dropdown');
    if (logoutDropdown) logoutDropdown.addEventListener('click', (e) => { e.preventDefault(); logoutUserAndRedirectIfNeeded(); });

    // ===============================
    // REGISTRO
    // ===============================

    const btnReg = document.getElementById('btn-register');
    const regName = document.getElementById('reg-name');
    const regEmail = document.getElementById('reg-email');
    const regPass = document.getElementById('reg-pass');
    const regMsg = document.getElementById('reg-msg');

    if (btnReg) btnReg.addEventListener('click', () => {
        const name = (regName.value || '').trim();
        const email = (regEmail.value || '').trim().toLowerCase();
        const pass = regPass.value || '';

        // Verifica campos vazios
        if (!name || !email || !pass) {
            showMsg(regMsg, 'Preencha todos os campos', false);
            return;
        }

        // Validação do nome (máx 10 caracteres)
        if (name.length > 10) {
            showMsg(regMsg, 'O nome deve ter no máximo 10 caracteres', false);
            return;
        }

        // Validação de e-mail
        if (!isValidEmail(email)) {
            showMsg(regMsg, 'E-mail inválido', false);
            return;
        }

        // Senha mínima
        if (pass.length < 6) {
            showMsg(regMsg, 'Senha mínima de 6 caracteres', false);
            return;
        }

        const users = getUsers();

        // Verifica se e-mail já existe
        if (users.find(x => x.email === email)) {
            showMsg(regMsg, 'E-mail já cadastrado', false);
            return;
        }

        // Salva novo usuário
        users.push({ name, email, password: pass });
        saveUsers(users);

        // Loga automaticamente após registrar
        localStorage.setItem('pcbuilder_currentUser', JSON.stringify({ name, email }));

        showMsg(regMsg, 'Cadastro realizado ✅', true);
        setTimeout(() => { closeAuthModal(); updateAuthUI(); }, 900);
    });
});
