document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('.theme-toggle-icon');
    const themeLabel = themeToggle.querySelector('.theme-toggle-label');
    const shareBtn = document.getElementById('shareBtn');
    const shareStatus = document.getElementById('shareStatus');
    const savedTheme = localStorage.getItem('profile-card-theme');
    const initialTheme = savedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

    const setTheme = (theme) => {
        const isDark = theme === 'dark';
        document.documentElement.dataset.theme = theme;
        themeToggle.setAttribute('aria-pressed', String(isDark));
        themeToggle.setAttribute('aria-label', `${isDark ? '라이트' : '다크'} 모드로 전환`);
        themeIcon.textContent = isDark ? '☀' : '☾';
        themeLabel.textContent = `${isDark ? '라이트' : '다크'} 모드`;
    };

    setTheme(initialTheme);

    themeToggle.addEventListener('click', () => {
        const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        localStorage.setItem('profile-card-theme', nextTheme);
        setTheme(nextTheme);
    });

    shareBtn.addEventListener('click', async () => {
        const shareData = {
            title: '권동준 프로필',
            text: '권동준의 개인 프로필 카드를 확인해보세요!',
            url: window.location.href
        };

        shareStatus.textContent = '';

        try {
            if (navigator.share) {
                await navigator.share(shareData);
                shareStatus.textContent = '프로필을 공유했습니다.';
            } else if (navigator.clipboard) {
                await navigator.clipboard.writeText(window.location.href);
                shareStatus.textContent = '프로필 링크를 복사했습니다.';
            } else {
                shareStatus.textContent = '이 브라우저에서는 링크 공유를 지원하지 않습니다.';
            }
        } catch (error) {
            if (error.name !== 'AbortError') {
                shareStatus.textContent = '공유하지 못했습니다. 다시 시도해 주세요.';
                console.error('프로필 공유에 실패했습니다.', error);
            }
        }
    });
});