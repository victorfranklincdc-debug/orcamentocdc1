(function () {
    const path = window.location.pathname;
    const currentPage = path.split('/').pop() || 'index.html';
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

    // Path detection for subdirectories (handles both / and \ for Windows)
    const isSubDir = path.toLowerCase().includes('/empilhadeiras/') ||
        path.toLowerCase().includes('/prolab/') ||
        path.toLowerCase().includes('/drones/') ||
        path.toLowerCase().includes('/hub/') ||
        path.toLowerCase().includes('\\empilhadeiras\\') ||
        path.toLowerCase().includes('\\prolab\\') ||
        path.toLowerCase().includes('\\drones\\') ||
        path.toLowerCase().includes('\\hub\\');

    // Root entry point is now index.html
    const loginPath = isSubDir ? '../index.html' : 'index.html';

    // Se não estiver logado e não for a página de login (index.html), redireciona
    if (!isLoggedIn && (currentPage !== 'index.html' && currentPage !== '')) {
        window.location.href = loginPath;
    }
})();

function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
    const path = window.location.pathname;
    const isSubDir = path.toLowerCase().includes('/empilhadeiras/') ||
        path.toLowerCase().includes('/prolab/') ||
        path.toLowerCase().includes('/drones/') ||
        path.toLowerCase().includes('/hub/') ||
        path.toLowerCase().includes('\\empilhadeiras\\') ||
        path.toLowerCase().includes('\\prolab\\') ||
        path.toLowerCase().includes('\\drones\\') ||
        path.toLowerCase().includes('\\hub\\');

    window.location.href = isSubDir ? '../index.html' : 'index.html';
}
