document.addEventListener('DOMContentLoaded', () => {
    // Search elements
    const searchInput = document.getElementById('mainSearchInput');
    const searchButton = document.querySelector('.search-button');
    const categoryCards = document.querySelectorAll('.category-card');

    // Function to handle search
    const performSearch = (query, type = 'general') => {
        if (!query.trim()) {
            alert('검색어를 입력해주세요.');
            return;
        }

        const typeName = {
            'general': '전체',
            'title': '제목',
            'basis': '근거',
            'argument': '주장',
            'fact': '사실'
        }[type] || type;

        console.log(`Searching for "${query}" in [${typeName}]`);
        // In a real app, this would redirect or fetch data
        alert(`'${query}'에 대한 ${typeName} 검색을 시작합니다.`);
    };

    // Event listeners for search
    searchButton.addEventListener('click', () => {
        performSearch(searchInput.value);
    });

    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch(searchInput.value);
        }
    });

    // Event listeners for category buttons
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const type = card.getAttribute('data-type');
            const query = searchInput.value;
            
            // If there is a query, search immediately with that type
            // If no query, maybe focus input or say "enter query for X search"
            
            if (query.trim()) {
                performSearch(query, type);
            } else {
                searchInput.focus();
                // Optional: visual feedback to tell user to type something
                searchInput.parentElement.style.borderColor = '#646cff';
                setTimeout(() => {
                    searchInput.parentElement.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                }, 1000);
            }
        });
    });

    // Add 3D tilt effect to cards
    categoryCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -10; // max rotation deg
            const rotateY = ((x - centerX) / centerX) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });
});
