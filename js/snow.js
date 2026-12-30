document.addEventListener('DOMContentLoaded', () => {
    function fall(flake) {
        flake.style.left = Math.random() * 100 + 'vw';
        flake.style.fontSize = 10 + Math.random() * 5 + 'px';
        flake.animate(
            [
                { transform: 'translateY(0) rotate(0deg)' },
                { transform: `translateY(110vh) rotate(${Math.random() * 720}deg)` }
            ],
            { duration: 5000 + Math.random() * 10000 }
        ).onfinish = () => fall(flake);
    }

    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const flake = document.createElement('div');
            flake.className = 'snowflake';
            flake.textContent = 'x';
            flake.style.top = '-20px';
            document.body.appendChild(flake);
            fall(flake);
        }, i * 500);
    }
});